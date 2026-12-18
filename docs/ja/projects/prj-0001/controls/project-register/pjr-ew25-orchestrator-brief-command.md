---
specdojo:
  id: prj-0001:pjr-ew25-orchestrator-brief-command
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-18T12:59:53Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-18T23:32:04Z"
  conclusion: specdojo orchestrator brief（段階 0〜3・注意・次の一手、--format json）と、手元の設定の user.nickname・config set-user を足した。
  derived_from:
    - PJR-5XXE
  depends_on:
    - PJR-EVNR
---

# PJR-EW25 プロジェクトの段階と次の一手を返すコマンドを足す

## 1. 概要

設定・ブランチ・登録簿・handoff・受信箱・移行のお知らせを読み、プロジェクトの段階と勧める次の一手を、人とオーケストレーターが読める形（JSON を含む）で返すコマンドを足す。名前と出力は decision に従う。

## 2. 入力

- 版の計画（indie、2026-12-18）: 0.19.0 に含める。期限は 12/24。

## 3. 完了条件

- PJR-EVNR の決定（1-A・2-A・4-A）に従い、cli に `specdojo orchestrator brief [--project <id>] [--format text|json]` を足す。
- 段階は次の 4 つで、上から順に最初に当たるものを返す。
  - `0 未設定`: 設定ファイルが無い、または `projects` が空。
  - `1 ブランチが無い`: 対象 project の統合ブランチ（既定 `project/<id>/develop`）がローカルにもリモート追跡にも無い。
  - `2 登録簿が空`: 登録簿に項目が 1 件も無い。
  - `3 運用中`: 上のどれでもない。
- 段階とは別に「注意」を並べる。対象は、開いている handoff、受信箱の件数、当てはまる移行のお知らせ、古い配布の写し（`.specdojo/distributed-files.json` を使う `doctor` と同じ判定）、`review` と `waiting` の項目の件数、プロダクトのリポジトリ（`repos`）の path が無いこと、agent の実行の設定（`exec-defaults.yaml`・`agent-members.yaml`）が無いこと、手元の設定にニックネームが無いこと。各注意に、勧めるコマンドを 1 つ付ける。
- 段階と注意から、次の一手を 1 つ選んで示す（段階 0〜2 はその段階を進める一手、段階 3 は注意の先頭）。
- 手元の設定（`.specdojo/specdojo.local.config.json`、主の作業ツリーだけ）に、ローカルだけのキー `user.nickname` を足す。名簿（人と agent）の nickname・alias でなければ検証の誤りにする。設定リファレンスの「許可するキー」の表に書く。値を書くコマンド（例: `config set-user --nickname <name>`。名前は決めて記録する）を足す。
- `brief` は読むだけで、ファイル・ブランチ・カーソルを変えない（`register changes` のカーソルも進めない）。設定が読めないとき（`register_sync` が残るなど）も止まらず、段階 0 と誤りの注意を返す。
- `--format json` の形をコマンドリファレンスに書き、スキーマ（`docs/specdojo/schemas/v1/` に置く）で検査するテストを足す。段階 0〜3 と各注意の単体テスト、空のリポジトリから段階 0→1→2→3 へ進める結合テストを足す。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。保護された設定は変えない。型検査・テスト・lint は親の検証で通す。

- 2 回目の実行（2026-12-19、オーケストレーターの確かめで見つけた点）:
  - `config set-user --nickname` は、人の名簿（`members_path`）の nickname・alias だけを受け付ける。agent の名簿（`agent-members.yaml`）の nickname は誤りにする。誤りの文に名簿の全員を並べず、人の nickname だけを示す。`brief` の nickname の確かめも同じにする。
  - `review` の注意に添えるコマンドを、`review` の項目を読めるものにする（例: `npx specdojo register list --project <id> --status review`。今あるコマンドで足りなければ一覧のファイル `generated/pjr-index.md` を示す）。`register build` は勧めない。
  - 上の 2 点の単体テストを足す。

## 4. 作業内容

| No  | 作業                                                                                  | 担当 | 状態 | メモ                                                                                |
| --- | ------------------------------------------------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------- |
| 1   | `orchestrator brief` の判定（段階 0〜3・注意・次の一手）と事実の収集を足す            | DEV  | done | `cli:src/orchestrator/brief.ts`、`cli:src/commands/orchestrator-brief.ts`           |
| 2   | 手元の設定に `user.nickname` を足し、名簿で検査する                                   | DEV  | done | `cli:src/shared/local-config.ts`、`cli:src/shared/specdojo-config.ts`               |
| 3   | 値を書く `config set-user --nickname <name>` を足す                                   | DEV  | done | `cli:src/shared/local-user-config.ts`、`cli:src/shared/specdojo-config-commands.ts` |
| 4   | `--format json` のスキーマを足す                                                      | DEV  | done | `cli:docs/specdojo/schemas/v1/orchestrator-brief.schema.yaml`                       |
| 5   | 単体テスト（段階・注意・スキーマ・`user.nickname`）と結合テスト（段階 0→1→2→3）を足す | DEV  | done | 対象を絞った vitest で通過を確認                                                    |
| 6   | コマンドリファレンスと設定リファレンスを更新する                                      | DEV  | done | `brief` の節と JSON の形、`config set-user`、「許可するキー」の行                   |
| 7   | 型検査・テスト全体・lint を通す                                                       | DEV  | open | 完了条件どおり親の検証で通す（executor は実行しない）                               |
| 8   | `user.nickname` の検証と `brief` の確認を人の名簿（`members_path`）だけに絞る         | DEV  | done | `cli:src/shared/local-config.ts`、`cli:src/orchestrator/brief.ts`、リファレンス更新 |
| 9   | `brief` の `review` 注意を `generated/pjr-index.md` に改め、単体テストを足す          | DEV  | done | `cli:src/orchestrator/brief.ts`、`brief.test.ts`、`local-user-config.test.ts`       |

## 5. 対応結果

PJR-EVNR の決定（1-A・2-A・4-A）に従い、cli に `specdojo orchestrator brief [--project <id>] [--format text|json]` を足した。

- 段階は `0 unconfigured`・`1 no-branch`・`2 empty-register`・`3 operating` を上から判定する。設定が読めないとき（`register_sync` が残るなど）は止まらず、段階 0 と `config-error` の注意を返し、終了コードは 0。
- 注意は `config-error`・`missing-nickname`・`open-handoff`・`inbox`・`notice`・`review`・`waiting`・`distributed-files`・`missing-repo`・`missing-exec-settings` の順に並べ、各注意に勧めるコマンドを 1 つ付ける。次の一手は、段階 0〜2 では段階を進める一手、段階 3 では注意の先頭（注意が無ければ `register changes`）。
- 配った写しは `doctor` と同じ `distributedFilesStatus`、受信箱は `collectRegisterInboxEntries`、お知らせは `evaluateRepositoryNoticesWithConfig` で判定する。`brief` は読むだけで、結合テストで作業ツリー・ref・`register changes` のカーソルが変わらないことを各段で確かめる。
- 手元の設定にローカルだけのキー `user.nickname` を足した。人の名簿（`members_path`）の nickname・別名でなければ設定の検証の誤りにし（agent の名簿の nickname・別名は受け付けず、誤りの文にも人の nickname だけを示す）、`sync_worktree_root` と同じく linked worktree 自身のファイルでは受け付けない。`config show` は `local-user: nickname = <nickname>` を出す。
- 値を書くコマンドの名前は `config set-user --nickname <name>`（`--dry-run` あり）に決めた。`config` の下に置き、手元の設定の値であることが名前で分かるようにした。名簿は検査せずに読んだ共有の設定から引き、誤った名前が残っていても書き換えられるようにした。
- 2 回目の実行（2026-12-19）:
  - `rosterNicknames`・`unknownUserNicknameMessage`（`cli:src/shared/local-config.ts`）を人の名簿（`members_path`）の `type: "human"` と人へ解決する別名だけに絞り、`agent-members.yaml` の nickname・別名を誤りにして、誤りの文に人の nickname だけを示すようにした。`collectBriefFacts`（`cli:src/orchestrator/brief.ts`）でも同じ判定を行い、agent の nickname が書かれていれば `config-error` と `missing-nickname` を返す。
  - `review` の注意の `command` を、`register build` から一覧ファイル `<project_register_path>/generated/pjr-index.md`（未解決時は `generated/pjr-index.md`）へ改めた（`register list` は未実装のため一覧ファイルを示す）。
  - 上の 2 点の単体テストを `cli:tests/src/shared/local-user-config.test.ts` と `cli:tests/src/orchestrator/brief.test.ts` に足し、コマンドリファレンスと設定リファレンスを更新した。
- 再開時: 親の検証で `tests/repo/cli-verb-taxonomy.test.ts` が `config` のサブコマンドの並びに `set-user` が無いため落ちた。[[specdojo:waza-guide|技の全体ガイド]] の「生成系動詞の標準」は生成・実行の動詞（`scaffold`・`build`・`refresh`・`run`）だけを定め、値を書く `set-user` はその対象外で、`move-events`・`rewrite-repo-paths` と同じ「動詞-対象」の形のため名前は変えない。テストの期待を `init`・`show`・`set-user`・`scaffold` にした。分類の文書にサブコマンドの一覧は無く、コマンドリファレンスの `config` の表には既に載せている。
- 判断した点（_ASSUMPTION_）:
  - 段階 2 は、`project_register_path` が無い・登録簿のディレクトリが無いときも当て、次の一手を `register scaffold` にした。
  - `missing-exec-settings` は `run.exec_defaults`（既定 `.specdojo/exec-defaults.yaml`）と `agent_members_path`（既定 `.specdojo/agent-members.yaml`）の有無で見る。
  - `missing-nickname` は注意の先頭近く（`config-error` の次）に置き、段階 3 ではまず誰が使っているかを聞く一手になるようにした。

### 5.1. CHANGELOG に書く事項

- 区分: 追加
- 文案: `specdojo orchestrator brief`（experimental）を足しました。設定・統合ブランチ・登録簿・handoff・受信箱・移行のお知らせ・配った写し・手元の設定を読み、プロジェクトの段階（未設定・統合ブランチが無い・登録簿が空・運用中）と注意、勧める次の一手を返します。`--format json` の形は `docs/specdojo/schemas/v1/orchestrator-brief.schema.yaml` です。読むだけで、ファイル・ブランチ・`register changes` のカーソルを変えず、設定が読めないときも段階 0 と誤りの注意を返します（PJR-EW25）。
- 区分: 追加
- 文案: ローカル設定 `.specdojo/specdojo.local.config.json` に、このチェックアウトを使う人のニックネーム `user.nickname` を足しました。人の名簿（`members_path`）の nickname か別名でなければエラーにします。`specdojo config set-user --nickname <name>` で書けます（PJR-EW25）。

オーケストレーターの確かめ（2026-12-19）: 1 回目の版を作業ツリーで build し、specdojo-specdojo で `orchestrator brief --project prj-0001`（段階 3・注意 3 件・次の一手）、空のディレクトリで段階 0、`--format json`（version・project・stage・cautions・next）、`config set-user --dry-run` を流した。直す点 2 つ（agent の nickname を受け付ける、review の注意が register build を勧める）を 2 回目で直し、差分で確かめた（人の名簿だけを照らす、一覧ファイルを示す）。cli develop へ取り込んだ（fc1c6fa）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-evnr-onboarding-stages-decision|PJR-EVNR オンボーディングの段階・状態判別のコマンドの名前・init を絞る範囲を決める]]（根拠の決定）
- [[prj-0001:pjr-5xxe-orchestrator-onboarding|PJR-5XXE]]（epic）
- [[specdojo:command-reference|コマンドリファレンス]]（`orchestrator brief`・`config set-user`）
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]（ローカル設定の `user.nickname`）
