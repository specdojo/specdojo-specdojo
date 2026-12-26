---
specdojo:
  id: prj-0001:pjr-kyx0-init-full-lockfile-npm-ci
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-26T08:39:31Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-26T09:55:59Z"
  conclusion: init が足した依存を package-lock.json にも足し、直後の npm ci が失敗しないようにした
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

### 5.1. 直した内容

`init` が Slidev か lefthook の依存を `package.json` に足したとき、`package-lock.json` があれば `npm install --package-lock-only --ignore-scripts` で lock にも足す（`cli:src/init/lockfile-sync.ts`）。`node_modules` には入れない。

- 流す前にコマンドを、終えた後に足した件数を表示する。
- 既存の項目が消える、または版・取得元が変わるときは、lock を元に戻す。
- lock を直せないとき（通信が無い、既存の項目が変わる、`lockfileVersion` 1 の旧形式）は、lock を元のまま残して理由を表示し、最後の「次の手順」の 1 番目に、コンテナを作る前にホストで `npm install` を流すことを出す。
- 通信が戻ってから `init` を同じ指定で流し直しても、lock が合う。

### 5.2. 選んだ理由

- `post-create.sh` で `npm ci` の失敗を `npm install` に切り替える案は採らない。コンテナの中で lock が黙って書き換わり、既に導入した環境にも更新の差分が出るため。
- 案内だけにする案は採らない。`init` の直後にコンテナを作ると失敗したままになるため。
- `--ignore-scripts` を付ける。lock だけの更新でも、npm は利用者の `prepare` などを流すため。
- `--lefthook` も対象にした。同じ原因で `npm ci` が失敗するため。
- `config scaffold` は対象にしない。続けて `npm install` を流す手順を画面と文書で案内しているため。
- `devcontainer scaffold` は `package.json` を変えないため、直す必要がない。

### 5.3. 確認結果

- 実物の npm と手元の registry で、`init` の直後の `npm ci --dry-run` が `full`・`--slidev`・`--lefthook`・`recommended`・`minimal` のすべてで成功した。registry につながらない場合は、lock が元のまま残り、最後の「次の手順」に案内が出た。
- 公開の registry でも 1 回確かめた。`specdojo` を入れたリポジトリで `full` を流すと、lock に 679 件が足され（58 件から 737 件）、`init` 全体は約 4 秒で終わり、`npm ci --dry-run` が成功した。
- 場合分けのテストを `cli:tests/src/init/lockfile-sync.test.ts` と `cli:tests/src/init/lockfile-sync.integration.test.ts` に足した。関連するテスト 351 件が通った。
- 未確認: 実際のコンテナの作成と、Windows・macOS での実行。

### 5.4. 既に導入した環境への影響

- `post-create.sh` は変えていない。`update` で出る差分も、作り直しの必要もない。
- 既に lock がずれている環境は、更新だけでは直らない。`node_modules` の volume が空の状態でコンテナを作ると失敗するため、ホストで `npm install` を流す。

### 5.5. CHANGELOG に書く事項

- 区分: 修正
- 文案: `init` で Slidev（`full` か `--slidev`）や Git hook（`--lefthook`）の依存を足したとき、`package-lock.json` にも足すようにしました。直後に Dev Container を作っても `npm ci` が失敗しません。lock を直せないときは元のまま残し、最後の「次の手順」でホストの `npm install` を案内します。既に lock がずれている場合は、ホストで `npm install` を流してください（PJR-KYX0）。

### 5.6. 残っている作業

- なし。保護された設定の変更も無い。

## 6. 関連ドキュメント

- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]: `init` が lock を更新する条件を追記した（英語版も同じ内容に更新）。
- [[prj-0001:pjr-v0cg-retire-slidev-option|PJR-V0CG]]: `--slidev` の廃止の検討。
