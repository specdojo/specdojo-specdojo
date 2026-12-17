---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-p9ek-20261217t032827z-46e4c4aa
  type: exec-result
  task_id: T-DOC-GRADE-1216-P9EK
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-P9EK/20261217T032827Z-46e4c4aa/plan.md
  started_at: "2026-12-17T03:28:39.956Z"
  completed_at: "2026-12-17T03:38:18.291Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md
---

# Edit Result

## 1. 実施内容

- 統括オーケストレーター設計ガイドで、採点の指摘 F001〜F022 のうち、文書の分割にあたる F010 を除く 21 件を、実装・設定・コマンドリファレンス・登録簿に照らして直しました。
- F010 は「判断が要る指摘」として申し送ります。このタスクでは文書を分割しない決まりのため、通知の章は現在の文書に残しています。
- 差分は 1 ファイルで、117 行の追加と 187 行の削除です。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: F010 を除く採点の指摘を直しました。コマンドのオプション・出力・終了コード、付与の検査の表、検知と PTY の表は、`specdojo:command-reference` に同じ情報があることを確かめて参照に置き換えました。「新しく足すコマンド」の節は「流れ」へまとめ、PJR-PFC7 時点の調査記録は現在の設計の前提になる 3 行に絞りました。統括の起票の上限と連鎖の深さは `_UNDECIDED_` とし、codex と opencode の未確認の点は PJR-DAD0 への参照とともに本文に書きました。

## 3. 申し送り

- 判断が要る指摘（F010）: 「register の変化の通知」の章は、各 project のオーケストレーターも使う `orchestrator attach` の設計で、計画と付与とは読む人と更新の時期が異なる。選択肢: (1) 通知の guide として分ける。`specdojo:command-reference` の 2 か所の参照と、`src/orchestrator/attach.ts`・`attach-idle.ts`・`attach-notify.ts`・`src/register/changes.ts`・`changes-cursor.ts` のコメントの参照先も直す。(2) 今の文書に残す。このタスクでは文書の分割をしない決まりのため、残した。
- 未決（F001・F013）: 統括の起票の上限（1 日 10 件の案）と `derived_from` の連鎖の深さ（2 段の案）は、ガイドで `_UNDECIDED_` とした。PJR-M9H2 は epic PJR-FRTY の中で値を決めるとしている。決めたら設定のキーの実装も要る。
- 別の文書の食い違い: cli の `templates/coordinator/skills/coordinator-orchestrator/SKILL.md` は `daily_issues`（既定 10）と `max_derivation_depth`（既定 2）を上限として示すが、`src/shared/coordinator-config.ts` は `daily_autopilot` だけを受け付ける。SKILL.md の記述を直すか、キーを実装するかを決める。
- 別の文書の食い違い: 同じ SKILL.md は、困ったときに統括の project へ `--type question --by coordinator-orchestrator` で起票するとするが、`src/shared/specdojo-members.ts` の `RESERVED_ACTOR_PERMISSIONS` は統括の project の中では epic・decision・todo の `add` しか許さず、拒否される。選択肢: (1) 統括の project の中で question を許す、(2) SKILL.md の起票の種類を変える。翌朝の結果を note として残す手順も、同じ理由で統括の名では起票できない。
- 別の文書の不足: SKILL.md の `coordinator plan draft` の手順に `--commit` が無い。`grant` は計画を Git の refs から読むため、commit しないと付与できない。
- 別の文書の参照: SKILL.md は各コマンドの仕様の正をこのガイドとしているが、仕様は `specdojo:command-reference` と `specdojo:specdojo-config-reference` への参照に置き換えた。SKILL.md の参照先も直すとよい。`specdojo:command-reference` の「coordinator」の冒頭の「設計と今後足すコマンド」も、足すコマンドが実装済みになったため見直しの候補。
- 見出しの扱い: 「新しく足すコマンド」の節は中身がコマンドリファレンスと重なり、名前も実態と合わないため、節ごと「流れ」へまとめた。cli の docs・src・tests・templates と登録簿を検索したが、登録簿のヒットはほかの見出しとまとめて検索した結果で、この見出しだけの参照元は切り分けていない。「子の todo の分け方の案」「実装の分け方の案」は、open の個票 PJR-T9N4・PJR-C3GF・PJR-DAD0 が番号で参照しているため、見出しと番号（7・9・4）を残した。実態に合わせて名前を変えるなら、これらの個票の参照も直す。「今の実装で確かめた振る舞い」は名前を変えず、中身を現在の振る舞いだけにした。
- F022: codex と opencode の承認の確認の型と、opencode の応答後の画面は、今も実機で未確認。`_ASSUMPTION_` を外し、未決事項を登録簿の個票で追う `specdojo:document-metadata-standard` の運用に合わせて、未確認であることと PJR-DAD0 への参照を本文に書いた。画面の模型についての `_ASSUMPTION_` は、見分けられない画面が見つかったときの対応として書き直した。
- 削除・統合の根拠: コマンドのオプション・出力・終了コード、付与の検査の表、検知と PTY の表は、`specdojo:command-reference` の coordinator・register・orchestrator の章に同じ情報があることを確かめて参照にした。PJR-PFC7 の時点の調査記録は現在と異なる行が多いため、現在の設計の前提になる 3 行だけを残した。`specdojo:register-operation-guide` は autopilot の箇所だけを確かめ、`based_on` のほかのガイドの本文は読んでいない。
- 作業用の `tmp/edit.py`（プロジェクトリポジトリの worktree）は、実行にも削除にも許可が要り、使わないまま残っている。commit の対象外。
- 適用外の検証: `npm run validate:history-links`（変更したのは cli のガイド 1 ファイルだけで、個票・plan・result を変更していない）
- 適用外の検証: `specdojo catalog validate`（変更は cli リポジトリのガイドだけで、docs/ja/projects/ の外にある）

## 4. 進め方と型の適用

plan では rulebook・併せて適用する rulebook・recipe・sample がいずれも `_MISSING_` のため、既存の対象成果物を基準に、指摘を実装・設定・`specdojo:command-reference`・登録簿に照らして直しました。仕様の再掲は、参照先に同じ情報があることを確かめてから `specdojo:command-reference` と `specdojo:specdojo-config-reference` への参照に置き換えました。`specdojo:register-operation-guide` は autopilot の箇所だけを確かめ、`based_on` のほかのガイドの本文は読んでいません。 削除と統合: PJR-PFC7 時点の調査記録は現在と異なる行が多いため、現在の設計の前提になる 3 行だけを残しました。「新しく足すコマンド」の節は、内容がコマンドリファレンスと重なり名前も実態と合わないため、「流れ」へまとめました。「子の todo の分け方の案」と「実装の分け方の案」は、open の個票が番号で参照しているため、見出しと番号を残しました。 未解消の指摘: F010 は文書の分割が必要なため直していません。次のアクションは、通知を別の guide に分けるか現在の文書に残すかの判断です。 F022: `_ASSUMPTION_` は外すか書き直しましたが、codex と opencode の承認の確認の型と、opencode の応答後の画面は、実機では未確認のままです。未確認であることは本文に書き、PJR-DAD0 を参照しています。
