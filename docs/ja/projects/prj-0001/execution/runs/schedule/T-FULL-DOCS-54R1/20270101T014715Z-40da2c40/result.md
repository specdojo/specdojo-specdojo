---
specdojo:
  id: prj-0001:xer-t-full-docs-54r1-20270101t014715z-40da2c40
  type: exec-result
  task_id: T-FULL-DOCS-54R1
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-54R1/20270101T014715Z-40da2c40/plan.md
  started_at: "2027-01-01T01:47:28.353Z"
  completed_at: "2027-01-01T01:54:00.805Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/070-system-acceptance-criteria/sac-integrity.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-integrity.md` を採点の指摘に沿って直した。`status` は `draft` のままである。
- F002・F003・F005〜F011・F013〜F016 に対応した。F016 は `_ASSUMPTION_` を外して解消し、対象範囲の確認を `QE` に申し送った。
- F001 は未対応で、根拠の文書に決定期限の定めがないため `PO` の判断に委ねる。F004 は相手側の文書の更新が必要で、本書では直せない。F012 は未解消で、`_UNDECIDED_` の行を追加して `QE` の判断に委ねる。
- 親の runner が実行した検査は、適用対象がすべて `passed`、それ以外は変更の種類により `not_applicable` だった。

## 2. 変更ファイル

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-integrity.md`: 受入の記録の置き場をリリースの個票とし、対象と主な除外、`AC-02` の対象外の理由と判定先、再判定の契機を示した。`register branch-check --commit` の指定と判定範囲、`register renumber` と `register update --topic` を使う試験、`[missing]` の `ERROR:` による判定を定めた。`SAC-INT-08` は同期を無効にして `register build` と `exec validate` で判定する形にし、`register branch-guard` は合否に使わないとした。全記録の検査の対象を `prj-0001` の記録とプロダクト文書として `_ASSUMPTION_` を外し、プロジェクト文書の対象も `prj-0001` とした。末尾の記述を短くして未達は `AC-04` に従って記録するとし、F012 の `_UNDECIDED_` の行を追加した。

## 3. 申し送り

- 判断が要る指摘（F001）: 未決事項の決定期限は、根拠の文書に定めがないため加えていない。`PO` が各論点の決定時期を決める。
- 判断が要る指摘（F012）: タスクの状態の変更を何から拾って実行 event と照合するかは、`nfr-integrity` にも定めがない。本書には `_UNDECIDED_` の行を足し、当面は拾った元を受入の記録に残すとした。`QE` が決め、`nfr-integrity` の `nfr-int-007` の測定手段にも反映する。
- F004（本書の外）: `nfr-integrity` の「関連ドキュメント導線」と `sac-reliability` の対象外の記述が本書を「未作成」としているため、相手側の更新が必要。
- 確認依頼（F016）: 全記録の検査の対象を、`based_on` の `AC-02` を根拠に `prj-0001` の記録とプロダクト文書とし、「`QE` が確定する」の `_ASSUMPTION_` を外した。`QE` はこの範囲を確認する。メモの章の `_TODO_` / `_UNDECIDED_` は rulebook が求める目印のため残した。
- 確認依頼（F010・F011）: `SAC-INT-08` の試験は同期を無効にした一時のリポジトリで行うとした。完全性要件の「検知の不足」（専用ブランチの上の書き換えは `register branch-guard` の対象外で、示されないものは不合格）に合わせた定め方である。`ARC` が過去の内容と比べる検査を同期の有無に依存する形で足す場合は、この前提を見直す。
- 判断が要る事項（F015）: 初期公開の後のリリースで、本書が不合格か未確認のときにリリースを止めるかは定めがない。本書には `AC-04` に従って記録することだけを書いた。`PO` が決める。
- 型の気づき: `specdojo:sac-template`（と `specdojo:sac-rulebook`）の「3. メモ / 将来課題」の表に、決定の時期を書く列がなく、リリース前判定に向けた順序付けの指摘が出た。案は「決める時期」の列を任意で足すことである。
- 適用外の検証: `npm run validate:history-links`（変更は `cli` の成果物 1 ファイルだけで、個票・plan・result を変えていない）
- 適用外の検証: `specdojo catalog validate`（変更はプロダクトリポジトリの成果物だけで、`docs/ja/projects/` に及ばない）

## 4. 進め方と型の適用

型は、rulebook の章構成を保ち、recipe は観点の確認に、sample は形式の参照に限って使った。実装の根拠は、コマンドリファレンス（register・exec）、`cli:src/register/` の renumber・file-changes・branch-commands、`cli:src/shared/register-merge.ts` の `checkRegisterGuard`、`cli:src/exec/commands.ts` の出力形式で確かめた。F016 は `based_on` の `AC-02` を根拠に対象範囲を定めた。F010・F011 は、完全性要件の「検知の不足」に合わせて試験条件を定めた。 未解消の指摘と次のアクションは次のとおりである。F001 は決定期限の根拠がないため加えず、`PO` が各論点の決定時期を決める。F012 は照合元の定めが `nfr-integrity` にもないため、当面は拾った元を受入の記録に残すとした。`QE` が照合元を決め、`nfr-integrity` の `nfr-int-007` の測定手段にも反映する。F004 は `nfr-integrity` と `sac-reliability` の側で本書を「未作成」とする記述を更新する。
