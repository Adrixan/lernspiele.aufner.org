// Runs the generated remote deploy script with bash against a temporary $HOME (no network, no SSH).
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { afterEach, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { BACKUP_KEEP, backupName, deployScript, pruneBackupsFunction } from '../scripts/deploy-script.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DOCROOT = 'lernspiele.aufner.org';
const ROUTES = ['teens/game'];
const ROOT_FILES = ['index.html'];
const homes = [];

afterEach(() => {
    while (homes.length) rmSync(homes.pop(), { recursive: true, force: true });
});

function write(path, content) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
}

function sha256(content) {
    return createHash('sha256').update(content).digest('hex');
}

function makeHome({ backups = [], extras = [] } = {}) {
    const home = mkdtempSync(join(tmpdir(), 'lernspiele-deploy-test-'));
    homes.push(home);
    write(join(home, DOCROOT, 'index.html'), 'old landing\n');
    write(join(home, DOCROOT, 'teens/game/index.html'), 'old game\n');
    write(join(home, DOCROOT, 'favicon.ico'), 'legacy\n');
    for (const id of backups) write(join(home, backupName(id)), `archive ${id}\n`);
    for (const name of extras) write(join(home, name), `extra ${name}\n`);
    return home;
}

function stageUpload(home, releaseId, { corrupt = false } = {}) {
    const stage = mkdtempSync(join(tmpdir(), 'lernspiele-stage-test-'));
    homes.push(stage);
    const files = {
        'index.html': 'new landing\n',
        'teens/game/index.html': 'new game\n',
        'release-info.json': `{"releaseId":"${releaseId}"}\n`,
    };
    for (const [path, content] of Object.entries(files)) write(join(stage, path), content);
    const checksums = Object.entries(files)
        .map(([path, content]) => `${corrupt && path === 'index.html' ? '0'.repeat(64) : sha256(content)}  ./${path}`);
    write(join(stage, 'checksums.sha256'), `${checksums.join('\n')}\n`);
    const tar = spawnSync('tar', ['-cf', join(home, `.lernspiele-upload-${releaseId}.tar`), '-C', stage, '.']);
    assert.equal(tar.status, 0, tar.stderr.toString());
}

function runBash(home, script) {
    return spawnSync('bash', ['-s'], {
        input: `set -euo pipefail\n${script}`,
        env: { PATH: process.env.PATH, HOME: home, LC_ALL: 'C' },
        encoding: 'utf8',
    });
}

function deploy(home, releaseId) {
    return runBash(home, deployScript({ releaseId, docroot: DOCROOT, routes: ROUTES, rootFiles: ROOT_FILES }));
}

function backupsIn(home) {
    return readdirSync(home).filter((name) => name.startsWith('lernspiele-backup-')).sort();
}

const OLD = ['20261027104933-3010359', '20261101072332-216473', '20261115182541-2752162', '20261115185359-2763686', '20261115190801-2782248'];

describe('deploy script', () => {
    test('keeps the configured number of backups', () => {
        assert.equal(BACKUP_KEEP, 3);
    });

    test('script generated from the real manifest is valid bash', () => {
        const manifest = JSON.parse(readFileSync(join(root, 'release-manifest.json'), 'utf8'));
        const script = deployScript({
            releaseId: '20261128120000-4242',
            docroot: manifest.deployment.remoteDocroot,
            routes: [...manifest.games, ...(manifest.redirects ?? [])].map((route) => route.path),
            rootFiles: ['index.html', 'css', 'js', 'fonts', 'img', 'favicon.svg', 'LICENSE'],
        });
        const check = spawnSync('bash', ['-n'], { input: script, encoding: 'utf8' });
        assert.equal(check.status, 0, check.stderr);
        assert.ok(script.indexOf('sha256sum -c') < script.indexOf('\nprune_backups ||'), 'pruning runs after the checksum check');
    });

    test('verified deploy keeps the newest 3 backups and leaves foreign files alone', () => {
        const current = '20261128120000-4242';
        const extras = ['lernspiele-backup-20261016-b5b6aad.tar.gz', 'lernspiele-backup-notes.txt', 'other.tar.gz'];
        const home = makeHome({ backups: OLD, extras });
        symlinkSync(join(home, 'other.tar.gz'), join(home, backupName('20261201000000-1')));
        stageUpload(home, current);

        const result = deploy(home, current);
        assert.equal(result.status, 0, result.stderr);
        assert.equal(readFileSync(join(home, DOCROOT, 'index.html'), 'utf8'), 'new landing\n');
        assert.equal(readFileSync(join(home, DOCROOT, 'teens/game/index.html'), 'utf8'), 'new game\n');
        assert.ok(existsSync(join(home, DOCROOT, 'favicon.ico')), 'files outside the release stay in the docroot');
        assert.deepEqual(backupsIn(home), [
            'lernspiele-backup-20261016-b5b6aad.tar.gz',
            backupName('20261115185359-2763686'),
            backupName('20261115190801-2782248'),
            backupName('20261128120000-4242'),
            backupName('20261201000000-1'),
            'lernspiele-backup-notes.txt',
        ].sort());
        assert.ok(existsSync(join(home, 'other.tar.gz')));
        assert.ok(!existsSync(join(home, `lernspiele-release-${current}`)), 'stage removed');
        assert.ok(!existsSync(join(home, `.lernspiele-upload-${current}.tar`)), 'upload removed');
        assert.match(result.stdout, /Pruned old backup lernspiele-backup-20261027104933-3010359\.tar\.gz/);
        assert.match(result.stdout, /Deploy verified/);
    });

    test('failed checksum check rolls back and deletes no backup', () => {
        const current = '20261128120000-4242';
        const home = makeHome({ backups: OLD });
        stageUpload(home, current, { corrupt: true });

        const result = deploy(home, current);
        assert.notEqual(result.status, 0);
        assert.match(result.stderr, /restoring backup/);
        assert.equal(readFileSync(join(home, DOCROOT, 'index.html'), 'utf8'), 'old landing\n');
        assert.equal(readFileSync(join(home, DOCROOT, 'teens/game/index.html'), 'utf8'), 'old game\n');
        assert.deepEqual(backupsIn(home), [...OLD, current].map(backupName).sort());
        assert.doesNotMatch(result.stdout, /Pruned/);
    });

    test('current backup survives even when it is not among the newest by name', () => {
        const current = '20261101000000-9';
        const home = makeHome({ backups: OLD });
        stageUpload(home, current);

        const result = deploy(home, current);
        assert.equal(result.status, 0, result.stderr);
        assert.deepEqual(backupsIn(home), [
            '20261115182541-2752162', '20261115185359-2763686', '20261115190801-2782248', current,
        ].map(backupName).sort());
    });

    test('nothing is deleted when there are no more than 3 backups', () => {
        const current = '20261128120000-4242';
        const home = makeHome({ backups: OLD.slice(-2) });
        stageUpload(home, current);

        const result = deploy(home, current);
        assert.equal(result.status, 0, result.stderr);
        assert.deepEqual(backupsIn(home), [...OLD.slice(-2), current].map(backupName).sort());
        assert.match(result.stdout, /3 archive\(s\), nothing to delete/);
    });

    test('pruning works without process substitution or external sort (chrooted host)', () => {
        // The aufner.org shell is chrooted without /dev/fd (release 20261128233218): `<(...)` fails there.
        const fn = pruneBackupsFunction('20261128120000-4242');
        assert.doesNotMatch(fn, /[<>]\(/, 'no process substitution');
        assert.doesNotMatch(fn, /\bsort\b/, 'no external sort');
        const current = '20261128120000-4242';
        // Created in shuffled order so that directory and glob order differ from the expected result.
        const home = makeHome({ backups: [OLD[3], current, OLD[0], OLD[4], OLD[2], OLD[1]] });
        const bin = join(home, 'bin');
        mkdirSync(bin);
        symlinkSync(spawnSync('bash', ['-c', 'command -v rm'], { encoding: 'utf8' }).stdout.trim(), join(bin, 'rm'));
        const bash = spawnSync('bash', ['-c', 'command -v bash'], { encoding: 'utf8' }).stdout.trim();
        const result = spawnSync(bash, ['-s'], {
            input: `set -euo pipefail\nHOME_DIR="$HOME"\n${fn}\nprune_backups`,
            env: { PATH: bin, HOME: home },
            encoding: 'utf8',
        });
        assert.equal(result.status, 0, result.stderr);
        assert.deepEqual(backupsIn(home), [OLD[3], OLD[4], current].map(backupName).sort());
    });

    test('a failing delete stops pruning with an error', () => {
        const current = '20261128120000-4242';
        const home = makeHome({ backups: [...OLD, current] });
        const bin = join(home, 'bin');
        mkdirSync(bin);
        write(join(bin, 'rm'), '#!/bin/sh\nexit 1\n');
        spawnSync('chmod', ['+x', join(bin, 'rm')]);
        const result = spawnSync('bash', ['-s'], {
            input: `set -euo pipefail\nHOME_DIR="$HOME"\n${pruneBackupsFunction(current)}\nprune_backups || { echo failed >&2; exit 3; }`,
            env: { PATH: `${bin}:${process.env.PATH}`, HOME: home },
            encoding: 'utf8',
        });
        assert.equal(result.status, 3);
        assert.deepEqual(backupsIn(home), [...OLD, current].map(backupName).sort());
    });

    test('pruning refuses to run without the current backup', () => {
        const home = makeHome({ backups: OLD });
        const result = runBash(home, `HOME_DIR="$HOME"\n${pruneBackupsFunction('20261128120000-4242')}\nprune_backups`);
        assert.notEqual(result.status, 0);
        assert.match(result.stderr, /pruning skipped/);
        assert.deepEqual(backupsIn(home), OLD.map(backupName).sort());
    });

    test('unsafe values are rejected before any script is generated', () => {
        const base = { releaseId: '20261128120000-4242', docroot: DOCROOT, routes: ROUTES, rootFiles: ROOT_FILES };
        assert.throws(() => deployScript({ ...base, releaseId: '../x' }), /Unsafe release id/);
        assert.throws(() => deployScript({ ...base, routes: ['teens/../..'] }), /Unsafe path/);
        assert.throws(() => deployScript({ ...base, routes: ['teens/$(id)'] }), /Unsafe path/);
        assert.throws(() => deployScript({ ...base, docroot: '' }), /Unsafe docroot/);
        assert.throws(() => pruneBackupsFunction('20261128120000-4242', 0), /positive integer/);
    });
});
