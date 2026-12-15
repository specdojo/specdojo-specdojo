---
specdojo:
  id: prj-0001:pjr-qsyp-attach-resize-release-prep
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
  registered_at: "2026-12-15T10:27:24Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-15T11:00:22Z"
  conclusion: attach が SIGWINCH と標準出力の resize の両方で大きさの変更を受けるようにし（同じ大きさは冪等）、attach を experimental にして CHANGELOG の Unreleased に attach・register changes・doctor の node-pty・node-pty 1.2.0-beta.19 を足した（feature/coordinator a06c90e）。34 秒はコード上の待ち（最大約 7 秒）では説明できず、実機の計時が無いため直しは入れていない
  derived_from:
    - PJR-DAD0
---

# PJR-QSYP orchestrator attach で端末の大きさの変更を Windows でも受け、リリースの準備をする

## 1. 概要

attach が標準出力の resize でも大きさの変更を受けるようにし、消してから通知までの 34 秒の原因を確かめ、attach を experimental にして CHANGELOG に足す

## 2. 入力

- 2026-12-15、indie の依頼。Windows では SIGWINCH が限られた場面でしか届かず、TUI の表示の幅が追従しないおそれがある（オーケストレーターの調べ）
- indie の考え: それなりに安定していれば新しい版をリリースし、試しながら使う

## 3. 完了条件

- `orchestrator attach`（cli の `src/orchestrator/attach.ts`）が、端末の大きさの変更を `SIGWINCH` に加えて標準出力の `resize` の知らせでも受け、PTY の大きさと待ち受けの見分けの行数を更新している。Windows では `SIGWINCH` が限られた場面でしか届かないため。同じ変更で 2 回更新しても害が無い（同じ大きさなら何もしないか、冪等である）。
- 打ちかけの文字を消してから通知が入るまでに 34 秒かかった件（PJR-DAD0 の対応結果）について、まとめる時間・入力と出力の静けさの待ち・監視の間隔のどれが効いたかを、コードと既存のテストで読み解き、対応結果に書いている。設計（PJR-9SCM の章）の意図より長いことが分かれば直し、テストを足す。意図どおりなら理由を書く。
- リリースの準備として、`orchestrator attach` を `src/shared/command-stability.ts` で experimental にしている（`register changes` と同じ）。`CHANGELOG.md` の Unreleased に、`orchestrator attach`・`register changes`・`doctor` の `node-pty` の確かめ・`node-pty` 1.2.0-beta.19（optionalDependencies）を、利用者向けの言葉で足している。
- 大きさの変更の受け方と、上の直しにテストがある（`tests/src/orchestrator/attach.test.ts`）。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。

## 4. 作業内容

| No  | 作業                                                        | 担当 | 状態 | メモ                                                         |
| --- | ----------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------ |
| 1   | 標準出力の `resize` でも大きさの変更を受ける                | DEV  | done | `attach.ts` の `applyResize`。同じ大きさなら何もしない       |
| 2   | 打ちかけを消してから通知までの 34 秒の原因を読み解く        | DEV  | done | 下の対応結果。コードの待ちは最大約 7 秒で、意図どおり        |
| 3   | `orchestrator attach` を experimental にし CHANGELOG に足す | DEV  | done | `command-stability.ts`・コマンドリファレンスの表・Unreleased |
| 4   | テストを足す                                                | DEV  | done | `attach.test.ts` に 2 件。attach と shared のテストは通過    |

## 5. 対応結果

- 大きさの変更: `cli:src/orchestrator/attach.ts` で `SIGWINCH` と標準出力の `resize` の両方を `applyResize` に束ねた。PTY とアイドル判定の行数を更新し、同じ大きさなら何もしない（二重の知らせは冪等）。終了時に購読を外す。`AttachOutput` に任意の `on`・`off` を足した。
- 34 秒の読み解き: 試した設定は `--interval 5s --coalesce 5s`。消した後の待ちは、入力の静けさ 5 秒（`inputQuietMs`、最後のキーから。1 文字消すたびに数え直す）、出力の静けさ 2 秒（5 秒の中に収まる）、500ms ごとの確かめを 2 回続けて待ち受け（約 1 秒）の合計で、最大約 7 秒。まとめる時間（5 秒）は打っている間に過ぎており、監視の間隔は通知の待ちに入らない（`firstSeenAt` は一度付けば残る）。コードの待ちだけでは 34 秒にならず、設計の意図どおり。既存テスト（Ctrl+U の後、4 秒は入らず 6 秒で入る）と足したテスト（消去の後 4.9 秒は入らず、6.5 秒までに入る）が裏づける。34 秒は、起票の時点から数えた、または消す操作が長引いて 5 秒の静けさが数え直された、のどちらかが妥当。実地の計時は残っていないため断定せず、直しは入れない。
- リリース準備: `command-stability.ts` に `"orchestrator attach": "experimental"` を足し、コマンドリファレンスの区分の表も合わせた。`CHANGELOG.md` の Unreleased に `orchestrator attach`・`register changes`・`doctor` の `node-pty` の確かめ・`node-pty` 1.2.0-beta.19（`optionalDependencies`）を足した。
- 検証: attach と shared のテスト（691 件）が通過。親の検証は runner が流す。
- 残課題: 34 秒の実機での再現と、Windows 実機での確かめは人の手。

## 6. 関連ドキュメント

- 元の確かめ: `prj-0001:pjr-dad0-attach-e2e-check`
