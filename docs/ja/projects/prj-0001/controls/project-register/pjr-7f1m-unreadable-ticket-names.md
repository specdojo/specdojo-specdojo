---
specdojo:
  id: prj-0001:pjr-7f1m-unreadable-ticket-names
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T16:38:54Z"
  due_on: null
  completed_at: "2026-12-27T17:45:50Z"
  conclusion: agent の許可の設定が読み取りを拒む名前の個票を、起票・改名・実行の前に見つけて、理由と直し方を示すようにした
  derived_from:
    - PJR-T9D1
  commit_type: fix
  commit_scope: register
---

# PJR-7F1M agent が読めない名前の個票を、起票と実行の前に見つける

## 1. 概要

topic に secret が入ると、守りの設定に当たって executor が個票を読めず、完了条件を知らないまま作業して止まる。先に見つけて名前の変え方を示す。0.23.0 で直す。

## 2. 入力

- 2026-12-28、PJR-T9D1（topic は `default-gitignore-secrets`）の executor が、個票を読めずに incomplete で止まった。配布する claude の許可の設定は、名前に `secret` を含むファイルの読み取りを拒む。個票のファイル名は topic から作るため、これに当たった
- 個票を読めないと完了条件が分からず、対応結果も書けない。この run は、完了条件で禁じた `CHANGELOG.md` も変えていた
- 名前を変えて避けた（`register update --topic`）。守りの設定は変えていない
- 登録簿には、ほかに `secret` を含む個票が 2 件ある（PJR-7FAS・FMA4。どちらも前の項目）

## 3. 完了条件

- 配布する許可の設定で読めない名前になる topic を、起票か `register update --topic` のときに見つけ、理由と、別の名前を付ける直し方を示す。拒むか警告にとどめるかは executor が選び、理由を対応結果に書く。
- タイトルから topic を自動で導くときは、読める名前になる。
- すでにある個票は、`exec run --register` が agent を起動する前に見つけ、名前の変え方を示して止まる。
- 判定に使う名前の決まりは、配布する許可の設定（claude・opencode など）から調べ、対象の agent ごとの違いを対応結果に書く。
- 守りの設定は変えない。許可も広げない。
- 上の動きをテストで確かめてある。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                         | 担当 | 状態 | メモ |
| --- | ---------------------------- | ---- | ---- | ---- |
| 1   | 読めない名前の決まりを調べる | DEV  | done | -    |
| 2   | 起票と実行の前に見つけて示す | DEV  | done | -    |
| 3   | テストと文書を直す           | DEV  | done | -    |

## 5. 対応結果

### 5.1. 読めない名前の決まり

配布する雛形の拒否は、どれも個票名（`pjr-xxxx-<topic>.md`）に当たらない。PJR-T9D1 を止めたのは、このリポジトリの `.claude/settings.json` の `Read(./**/*secret*)` で、雛形として配布しているファイルではない。そのため固定の語は持たず、実行するリポジトリの設定を読んで判定する。

| agent       | 配布する雛形の読み取りの拒否              | 判定に読む設定                                        | 一致の仕方                                                       |
| ----------- | ----------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------- |
| claude      | なし                                      | `.claude/settings*.json`、ロール別 settings の `Read` | gitignore 型。`/` の無い型は全階層、ディレクトリ一致は配下も拒む |
| opencode    | `*.env`・`*.env.*`・`secrets/**`          | `opencode.json`、agent 定義の `permission.read`       | `*` は `/` もまたぎ、後ろの規則が勝つ                            |
| antigravity | `.env`・`secrets/`・`credentials.json` 等 | `.specdojo/antigravity/` の `read_file`               | 固定のパスの前方一致                                             |
| codex       | なし                                      | なし（sandbox は読み取りを拒まない）                  | -                                                                |
| copilot     | なし                                      | なし（`--deny-tool` は読み取りを拒まない）            | -                                                                |

利用者のホームの設定（`~/.claude` など）は調べない。

### 5.2. 実施内容

- `register add`・`register update --topic`: 指定した topic が読めない名前になる場合は、拒否した規則と直し方を示して拒む。警告にしなかったのは、見落とすと実行の段で必ず止まり、起票の時点なら topic を指定し直すだけで済むためである。
- `register add` で topic を省略した場合: 原因の語を除き（除ききれなければ `item`）、警告を出す。
- `exec run --register`: 起動し得る agent（executor・reporter・fallback・post-review）の設定が個票を拒む場合、状態の変更と agent の起動の前に、改名の方法を示して止まる。`--resume` で agent を指定しないときは、すべての設定を調べる。
- どんな名前でも拒む設定（登録簿のディレクトリ全体など）は名前の問題ではないため、起票は拒まない。`exec run` は止まる。
- 守りの設定は変えていない。
- 成果物: `cli:src/shared/agent-read-deny.ts`、`cli:src/register/topic-readability.ts` と呼び出し側、テスト 2 本、`cli:docs/{ja,en}/specdojo/guides/register-operation-guide.md`。
- 残課題: PJR-7FAS・FMA4 は、claude で再実行する場合に改名が要る。

### 5.3. CHANGELOG に書く事項

- 区分: 追加
- 文案: agent の許可設定が読み取りを拒むファイル名（`secret` を含む topic など）の個票を、起票と実行の前に見つけます。`register add` と `register update --topic` は指定された topic を拒み、タイトルから導く topic は原因の語を除きます。`exec run --register` は agent を起動する前に、改名の方法を示して止まります。

## 6. 関連ドキュメント

- [[specdojo:register-operation-guide|プロジェクト登録簿運用ガイド]]
