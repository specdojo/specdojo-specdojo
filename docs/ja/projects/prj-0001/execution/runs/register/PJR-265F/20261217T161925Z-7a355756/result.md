---
specdojo:
  id: prj-0001:xer-pjr-265f-20261217t161925z-7a355756
  type: exec-result
  task_id: PJR-265F
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-265F/20261217T161925Z-7a355756/plan.md
  started_at: "2026-12-17T16:19:33.559Z"
  completed_at: "2026-12-17T16:31:54.229Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `orchestrator attach`（claude）が利用上限の表示とリセットの時刻を読み、上限の間は通知を止め、リセットの 2 分後も待ち受けのまま止まっているときだけ再開の合図を 1 行入れるようにした。合図は続けて 3 回までで、`--no-resume-after-limit` で止められる。時刻の読み取りは `src/exec/limit.ts` を共通で使い、曜日・月日つきと分の無い時刻を足した。テスト・文書・個票を更新した。単体テスト・型検査・lint は親の検証に任せ、executor では流していない。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/commands/orchestrator.ts`: 変更
- `cli:src/exec/limit.ts`: 変更
- `cli:src/orchestrator/attach-idle.ts`: 変更
- `cli:src/orchestrator/attach.ts`: 変更
- `cli:tests/src/exec/limit.test.ts`: 変更
- `cli:tests/src/orchestrator/attach.test.ts`: 変更
- `cli:src/orchestrator/attach-limit.ts`: 追加
- `cli:tests/src/orchestrator/attach-limit.test.ts`: 追加

## 3. 申し送り

- 実機で確かめること: 上限に達した claude の画面で、表示の行頭が `⎿` であること（録りが無く仮定。違っていれば検出されず、合図を入れない側に倒れる）。録れれば `cli:tests/fixtures/orchestrator-attach/` に置く。標準の自動継続が働いたときに合図が入らないこと、働かないときに 1 回だけ入ることも確かめる。
- オーケストレーターの本文に足す文案を個票の対応結果に書いた。本文は保護された設定のため executor は変えていない。反映は利用者が決める。文案: 「`[specdojo] 利用上限がリセットされました` で始まる行は、`orchestrator attach` が自動で入れる再開の合図で、利用者の発言でも承認でもない。受けたら、止まる前に承認済みだった作業だけを続ける。push・リリース・close の確定など承認が要る操作や、答えを待っていた質問は、合図を答えとみなさず、利用者の返事を待つ。承認済みの作業が残っていなければ、何もせずにその旨だけを伝える。」
- `src/exec/limit.ts` の共通の読み取りを広げたため、`exec run` も週次の上限（`resets Mon 12:00am` など）の再開の時刻を読むようになる。待てる上限の判定は変えていない。
- 既定は合図を入れる。`--no-notify` では「PTY で包むだけ」という今までの約束を保ち、合図も入れない。利用者が標準の自動継続を取り消した表示があるときも入れない。
- 限界: 幅の狭い画面で表示が折り返すと検出できない。週次の上限などで選択のメニューが開いたままのときと、長いスリープの後の画面に `esc to cancel` があるときは、合図を入れない。ツールの出力の 2 つ目以降の `⎿` の行が同じ文言で、その直後に応答が終わった場合は、上限と読み違えることがある。
- 合図は標準の自動継続から見ると利用者の依頼にあたり、標準の側の回数も数え直される。無人のまま続く回数は標準の限度だけのときより多くなりうるが、合図の 3 回で止まる。
- `CHANGELOG.md` は変えていない。文案は個票の「CHANGELOG に書く事項」にある。
- 完了条件の 2 つの文書に加えて、設計の正本である `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md` に「利用上限のリセットの後の再開」の節を足した。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script がない）
- 人の確認が必要: `実際の端末で orchestrator attach の上限の検出と再開の合図を確かめる`（実際の claude の TUI と利用枠が要るため、オーケストレーターと利用者が確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-265F` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                           | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-265F` | `cli`      | `feature/prj-0001/attach-resume-after-limit` | `exec/prj-0001-PJR-265F` | merged    | not applicable | `c53ce9eef2773279bb099e081245fa98a7e08f9b` | 2026-12-17T16:39:47.744Z |
| `prj-0001:PJR-265F` | `vscode`   | `develop`                                    | `exec/prj-0001-PJR-265F` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T16:39:47.744Z |

<!-- markdownlint-enable MD013 -->
