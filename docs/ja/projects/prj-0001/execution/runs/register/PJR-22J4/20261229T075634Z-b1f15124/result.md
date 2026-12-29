---
specdojo:
  id: prj-0001:xer-pjr-22j4-20261229t075634z-b1f15124
  type: exec-result
  task_id: PJR-22J4
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-22J4/20261229T075634Z-b1f15124/plan.md
  started_at: "2026-12-29T07:56:45.776Z"
  completed_at: "2026-12-29T08:20:25.713Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- `orchestrator launch` と `attach` が既定で挨拶の指示を 1 行渡すようにし、`--no-greeting`・利用者の最初の指示・会話を続ける引数では渡さないようにした。テストと型検査は親の検証に任せて流しておらず、実際の画面でも未確認。`cli:src/orchestrator/greeting.ts` を新設し、`launch.ts`・`attach.ts`・コマンド定義・日英の文面を直した。attach の再起動（`--continue`）は挨拶を除いた引数で起動する。テストは 5 つの provider ごとの引数の位置、渡す・渡さないの判定、`--prompt-file` との組み合わせ、再起動を足した。コマンドリファレンスと運用ガイドは日英とも直した。agent への指示（`cli:.agents/specdojo-orchestrator.agent.md`）は直していない。写しが保護された設定にあり executor は作り直せないため、文案を個票の対応結果と `handoff` に書いた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:src/commands/orchestrator.ts`: 変更
- `cli:src/orchestrator/attach.ts`: 変更
- `cli:src/orchestrator/launch.ts`: 変更
- `cli:src/shared/messages/en.ts`: 変更
- `cli:src/shared/messages/ja.ts`: 変更
- `cli:tests/src/orchestrator/attach.test.ts`: 変更
- `cli:tests/src/orchestrator/launch.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:tests/src/shared/reference-directories.test.ts`: 変更
- `cli:src/orchestrator/greeting.ts`: 追加
- `cli:tests/src/orchestrator/greeting.test.ts`: 追加

## 3. 申し送り

- agent への指示の反映が残る。`cli:.agents/specdojo-orchestrator.agent.md` 自体は保護の対象ではないが、本文の写し（`.claude/agents/`・`.codex/agents/`・`.opencode/agents/`・`.github/agents/`）が保護された設定にあり、正本だけを直すと写しとずれるため、正本も直していない。オーケストレーターが下の文案を正本の「セッションの始めと終わり」の最初の段落の後に足し、cli のリポジトリで `npm run orchestrator:sync` を流して写しを作り直す。
- agent への指示の文案（段落）: `[specdojo]` で始まり、起動時の合図であることを伝える 1 行は、`orchestrator launch`・`orchestrator attach` が最初の指示として渡したもので、利用者の発言ではない。承認・指示・質問への返事として扱わない。この 1 行を受けたら、上の `orchestrator brief` を読み、会話の言語（「言語の決め方」の `output_locale`）で 2〜3 文の挨拶を返す。挨拶には今の状態と次の一手を 1 つだけ入れ、注意の一覧や表は出さない。合図をきっかけに行ってよいのは読み取りだけで、起票・記帳・commit・設定の変更などの状態を変える操作は、利用者の返事を待つ。自分が勧めた次の一手を、承認されたものと見なさない。合図の無い起動（`--no-greeting`、前の会話の続き）では、挨拶をせずに利用者の発言を待つ。
- agent への指示の文案（状態ごとの話し始め。表にして段落の後に置く。上から順に、最初に当てはまる状態のものを使う。表に無い注意（移行のお知らせ・古い配布の写し）だけがあるときは、段階 3 の順でその注意を 1 つ伝える）: (1) 導入の直後（段階 0〜2）: 導入が済んだことと今の段階で足りないものを話し、その段階を進める最初の一歩（例: project を作る）を勧める。(2) 引き継ぎ（開いている `handoff`）: 前のセッションからの引き継ぎがあることを話し、引き継ぎを読んで受け取ることを勧める。(3) 受信箱: 届いている件数を話し、仕分けを勧める。(4) 確認待ち（`review`・`waiting`）: 確かめを待つ項目と止まっている項目の件数を話し、そのうち 1 件を確かめることを勧める。(5) 何も無い: 開いている注意が無いことを話し、今日進めたいことを聞く。表の形の文案は個票の対応結果の「agent への指示の文案」にある。
- `_ASSUMPTION_:` codex・agy・copilot・opencode の `--help` は executor の権限では流せなかった（承認が要るコマンドとして拒否された）。最初の指示の渡し方は個票の「入力」に、値を取るオプションと会話を続ける引数の名前は既存の実装（`cli:src/exec/antigravity-session.ts`）と一般に知られた名前に依った。claude だけ手元の `claude --help` で確かめた。一覧に無いオプションの後ろの引数は利用者の指示とみなし、挨拶を渡さない側に倒れる。実際の画面で違いが見つかったら、`cli:src/orchestrator/greeting.ts` の `GREETING_ARGUMENT_SPECS` を直す。
- 実際の画面での確かめ（個票の作業内容 No 4、担当 PM）が残る。5 つの provider で、既定で挨拶が出ること、`--no-greeting`・利用者の最初の指示・`--continue` や `--resume`・codex の `resume` で出ないこと、codex と antigravity の `--prompt-file` で本文と挨拶が 1 つの指示として届くこと、attach の `--restart-on-update` の再起動で挨拶が繰り返されないことを確かめる。
- `cli:tests/src/shared/command-shape.snapshot.json` は手で編集した（`orchestrator launch` と `orchestrator attach` に `--no-greeting` を足した）。作り直しのコマンドは親の検証と同じ test script のため流していない。並びや項目が違って「matches the snapshot」が落ちたときは、`cli:tests/src/shared/command-shape.test.ts` の先頭にあるコマンドで作り直す。
- `resolveOrchestratorLaunch` は `greeting` を省くと挨拶を渡す。引数の全体を比べる既存のテスト（`cli:tests/src/orchestrator/launch.test.ts` の 3 か所と `cli:tests/src/shared/reference-directories.test.ts` の 1 か所）には `greeting: false` を足した。型検査とテストは流していないため、親の検証の結果で確かめる。
- 運用ガイドには、常に挨拶を出したくないときは `package.json` の `orch:*` の `--` より前に `--no-greeting` を足すと書いた。`config scaffold` が作る `orch:*` の中身は変えていない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの `package.json` に `validate:history-links` の script が無い）
- 人の確認が必要: `specdojo orchestrator launch --provider &lt;name&gt;（5 つの provider の実際の画面）`（provider CLI の起動は executor の sandbox では行えない。オーケストレーターが、挨拶が出る場合と出ない場合（`--no-greeting`・利用者の最初の指示・会話の続き・attach の再起動）を実際の画面で確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-22J4` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                            | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | -------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-22J4` | `cli`      | `feature/next-0230` | `feature/orchestrator-opening-message` | merged    | not applicable | `c726dc29d138a3e1215dd283ac0dc5106972303e` | 2026-12-29T08:20:57.387Z |
| `prj-0001:PJR-22J4` | `vscode`   | `develop`           | `feature/orchestrator-opening-message` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T08:20:57.387Z |

<!-- markdownlint-enable MD013 -->
