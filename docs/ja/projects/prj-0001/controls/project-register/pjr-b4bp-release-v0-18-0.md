---
specdojo:
  id: prj-0001:pjr-b4bp-release-v0-18-0
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-15T11:48:40Z"
  due_on: "2026-12-15"
  completed_at: "2026-12-15T14:08:44Z"
  conclusion: specdojo@0.18.0 を公開した（latest、provenance あり）。Windows の CI で落ちたテストは PJR-ZACP で直した。npm から入れた版で init・doctor・register changes・attach を確かめた。WSL の導入確認は未実施
---

# PJR-B4BP 0.18.0 をリリースする

## 1. 概要

統括オーケストレーター・orchestrator attach（experimental）・Contract-Based Testing の型を含む 0.18.0 を、skill prj-0001-release の手順で公開する

## 2. 入力

- 2026-12-15、indie の判断: それなりに安定していれば新しい版をリリースし、試しながら使う。K-01・K-02 は待たずに出す（結果として K-03〜K-09 も含む）

## 3. 完了条件

- skill `prj-0001-release` の手順で 0.18.0 を準備している: CHANGELOG の 0.18.0 の節（0.17.1 の後に close した 53 件の「CHANGELOG に書く事項」と Unreleased の行を取り込み）、版の更新、`npm run check:release` と `npm audit --omit=dev --audit-level=high` の通過、`npm pack` の tarball での導入の確認、develop への取り込みと push、PR の本文ファイル。
- 利用者が `node tools/release/publish.mjs --version 0.18.0 --body <PR本文ファイル>` で PR・merge・タグ・公開の workflow を流し、npm stage を 2FA で承認する。
- 公開の後、npm から入れた 0.18.0 で `doctor`・`orchestrator attach`・`register changes` を確かめ、結果を対応結果に書く。WSL の導入確認は利用者が行えるときに行い、行わなければその旨を書く。

## 4. 作業内容

| No  | 作業                                                              | 担当                  | 状態 | メモ                             |
| --- | ----------------------------------------------------------------- | --------------------- | ---- | -------------------------------- |
| 1   | CHANGELOG の 0.18.0 の節・版の更新・develop への取り込み          | specdojo-orchestrator | done | -                                |
| 2   | check:release・npm audit・npm pack の導入確認・PR の本文          | specdojo-orchestrator | done | テストの時間切れは流し直しで通過 |
| 3   | Windows の CI で落ちたテストの直し                                | specdojo-orchestrator | done | PJR-ZACP                         |
| 4   | publish.mjs で PR・merge・タグ・公開の workflow、npm stage の承認 | indie                 | done | -                                |
| 5   | npm から入れた 0.18.0 の確かめ                                    | specdojo-orchestrator | done | WSL の導入確認は未実施           |

## 5. 対応結果

### 5.1. 公開の結果（2026-12-15）

- 公開: `specdojo@0.18.0`（`latest`）。provenance は `https://slsa.dev/provenance/v1`。PR #5 を `tools/release/publish.mjs` で取り込み、indie が npm stage を承認した。
- 途中で止まったこと: PR #5 の必須チェック Onboarding / windows-git-bash で `tests/src/coordinator/grant.test.ts` の 2 件が落ちた（Windows で `platformSpawn` が `cmd.exe` に包み直した引数を偽の実行役が読めない）。PJR-ZACP でテストを直して develop を送り直し、同じコマンドで再開した。
- 検査: `npm run check:release` の静的な検査は通過。テストは grade と同時に流した負荷で 57 件（47 件は時間切れ）落ち、落ちた 16 ファイルを流し直して 289 件が通った。取り込み直後の全体のテスト 6,823 件、`npm audit --omit=dev --audit-level=high`（0 件）も通過。
- `npm pack` の tarball と、npm から入れた 0.18.0 の両方で、空のリポジトリに `init`・`doctor`（`[ok] node-pty loadable`、ビルドなしで組み立て済みのバイナリ）・`register add --commit`・`register changes`（新規 1 件を表示）・`orchestrator attach --help`・`coordinator --help`・`kata show cbt-policy-rulebook` を確かめた。
- WSL の導入確認は行っていない（利用者が行えるときに行う）。
- CHANGELOG: 0.17.1 の後に close した 53 件の「CHANGELOG に書く事項」を集め、文案のあった PJR-ERGC の行を取り込んだ。ほかの事項（CBT の型・統括・attach など）はオーケストレーターが書いた。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
