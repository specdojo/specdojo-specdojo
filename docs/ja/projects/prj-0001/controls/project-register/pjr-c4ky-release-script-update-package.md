---
specdojo:
  id: prj-0001:pjr-c4ky-release-script-update-package
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-21T12:53:42Z"
  due_on: "2026-12-26"
---

# PJR-C4KY publish.mjs を流すだけで、@specdojo/update も含めて公開が進むようにする

## 1. 概要

リリースのスクリプトが @specdojo/update を扱わず、途中で利用者が別にタグ・公開・承認をして待つ必要がある。対象に加えて順番を守り、承認もスクリプトの中から呼ぶ。利用者の操作は 2FA だけにする

## 2. 入力

- indie の依頼（2026-12-21）: いつも途中で @specdojo/update を待って実行するようになっている。単純に mjs を実行するだけで進むようにしたい
- 原因: `cli:tools/release/publish.mjs` の `RELEASE_PACKAGES` に `@specdojo/update` が無い（0.19.0 で増えた package）。0.19.0（PJR-556R）と 0.19.1（PJR-ANGJ）では、specdojo の stage の承認の前に indie が別にタグを付けて公開した
- npm の承認は 2FA が要る。2FA を迂回する token では 401 になる（PJR-5KRY）。手元の npm は 11.12.1 で `stage` が無いため、`npx -y npm@^11.15.0` を使う
- `@specdojo/update` は 0.1.1 から Trusted Publishing で stage へ公開される

## 3. 完了条件

- `cli:tools/release/publish.mjs` の公開の対象に `@specdojo/update`（`packages/update/package.json`、タグ `update-v<版>`、`publish-update.yml`）を足す。ほかの任意の package と同じく、版を上げたとき（タグがまだ無いとき）だけ対象になる。
- 公開の順番を守る: `@specdojo/update` が対象のときは、その承認と npm の `latest` への反映を確かめてから、`specdojo` などほかの package の承認へ進む。specdojo の `update` が `npx @specdojo/update@latest` を呼ぶためである。順番は対象の一覧から分かる形にし、利用者が別の端末でタグを打ったり待ったりしなくてよい。
- 承認もスクリプトの中から呼ぶ: stage の ID が取れたら、package ごとに `npx -y npm@^11.15.0 stage approve <stage-id>` を端末の入出力をつないで起動し、利用者は 2FA の操作だけをすればよい。npm に login していないときは、同じ端末で login してから続けられる。2FA を迂回したり、token・OTP を引数・ログ・ファイルに残したりしない。
- 承認の起動に失敗したとき、標準入力が端末でないとき、stage の ID が取れないときは、これまでどおり承認のコマンドを表示して `latest` への反映を待つ。すでに `latest` が新しい版の package は承認を呼ばない。npmjs.com や別の端末で先に承認されたときも、続きへ進める。
- 途中で止まっても、同じコマンドで続きから再開できる。`--dry-run` は承認の予定と順番を示すだけで、何も変えない。`--yes` は段の確認だけを省き、2FA は省かない。
- 使い方の文（`--help`）と `cli:CONTRIBUTING.md` の説明を合わせる。
- テスト（`cli:tests/tools/release-publish.test.ts`）で、update が対象に入る・入らない、update の反映の後にほかの承認へ進む順番、承認の失敗と端末でない場合の動き、再開で承認を二度呼ばないこと、dry-run で承認を呼ばないことを確かめる。実際の公開・タグの push・承認・login はしない。
- skill `.agents/skills/prj-0001-release/SKILL.md` は保護された設定のため変えず、手順 9・10 の文案を対応結果に書く。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No. | 作業                                                       | 担当               | 状態 | メモ                                 |
| --- | ---------------------------------------------------------- | ------------------ | ---- | ------------------------------------ |
| 1   | 公開の対象と順番、スクリプトの中からの承認を実装する       | DEV                | open |                                      |
| 2   | テスト・`--help`・`CONTRIBUTING.md` を直す                 | DEV                | open |                                      |
| 3   | 実物で確かめ、skill の文案を反映する                       | オーケストレーター | open | skill の反映は indie の承認の後      |
| 4   | 次のリリースで、1 つのコマンドで最後まで進むことを確かめる | indie              | open | 2FA は実際の公開でしか確かめられない |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
