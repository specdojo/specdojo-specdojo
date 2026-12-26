---
specdojo:
  id: prj-0001:pjr-kyx0-init-full-lockfile-npm-ci
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-26T08:39:31Z"
  due_on: "2027-01-05"
  block_reason: "executor reported incomplete: `init` が足した依存を `package-lock.json` にも足すようにし、直後の `npm ci` が失敗しないことを実物の npm で確かめた。実装・テスト・日英の文書・個票は終えたが、確認に使った一時ファイル `cli:tests/src/init/tmp-real.integration.test.ts` を exec…"
  commit_type: fix
  commit_scope: devcontainer
---

# PJR-KYX0 init の full は package-lock.json を更新せず、コンテナ作成時の npm ci が失敗する

## 1. 課題内容

init --devcontainer-preset full は package.json に Slidev などを足すが package-lock.json を更新しない。そのままコンテナを作ると post-create.sh の npm ci が失敗する

## 2. 入力

- 確認（2026-12-26、specdojo 0.21.0）: init --yes --provider claude --devcontainer --devcontainer-preset full の直後に npm ci --dry-run を流すと EUSAGE で失敗し、@slidev/cli と prettier-plugin-slidev が lock に無いと出る。recommended では成功する
- 未確認: コンテナの作成そのものは試していない。post-create.sh は lock があり `node_modules` が空なら npm ci を流し、set -euo pipefail で動く
- init は「次の手順（Slidev）」で npm install を案内するが、長い出力の途中にあり、最後の「次の手順」には出ない
- 回避: init の後にホストで npm install を流すか、--no-slidev を付ける。担当と期限は未定
- 仕分け（2026-12-26、specdojo-orchestrator）: 理由: 導入の最初で失敗する。PJR-V0CG の決定を待たずに直す

## 3. 影響範囲

| 観点         | 影響                                                                       |
| ------------ | -------------------------------------------------------------------------- |
| スコープ     | `init` と `devcontainer scaffold` で `full` または `--slidev` を選んだ導入 |
| スケジュール | 導入の最初で止まる                                                         |
| コスト       | なし                                                                       |
| 品質         | 案内どおりに進めてもコンテナの準備が失敗する                               |
| 関係者       | Dev Container で始める人                                                   |

## 4. 対応方針

| 項目     | 内容                                                                                                      |
| -------- | --------------------------------------------------------------------------------------------------------- |
| 原因     | package.json に依存を足すが、package-lock.json を合わせない。post-create は lock があると `npm ci` を流す |
| 対応策   | lock とのずれを利用者が気づかないまま失敗する状態をなくす。方法は executor が選ぶ                         |
| 依存事項 | `--slidev` の廃止（PJR-V0CG）が決まっても、残っている間は要る                                             |
| 完了条件 | 下の一覧のとおり                                                                                          |

- `init` の直後にコンテナを作っても、依存の導入が失敗しない。`full`・`--slidev`・`recommended`・`minimal` で確かめる。
- lock を直せない場合（通信が無いなど）は、失敗の前に、ホストで流すコマンドが分かる。最後の「次の手順」にも出る。
- 利用者が自分で管理する lock を、黙って大きく書き換えない。選んだ方法と理由を書いてある。
- 既に導入した環境の `post-create.sh` への影響と、更新の差分の出方を書いてある。
- 上の場合分けのテストがある。実際のコンテナの作成は executor では行わず、未確認と書けばよい。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
