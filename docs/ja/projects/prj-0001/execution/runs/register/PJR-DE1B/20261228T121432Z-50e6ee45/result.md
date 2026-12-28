---
specdojo:
  id: prj-0001:xer-pjr-de1b-20261228t121432z-50e6ee45
  type: exec-result
  task_id: PJR-DE1B
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-DE1B/20261228T121432Z-50e6ee45/plan.md
  started_at: "2026-12-28T12:14:49.163Z"
  completed_at: "2026-12-28T12:25:38.288Z"
  agent: fable-executor
  block_reason: "parent validation failed: cli:validate-schema"
---

# Edit Result

## 1. 実施内容

- specdojo-cli の `v0.22.3` から `feature/next-0230`（先端 `88d846cb`）までの差分のうち、対象の本体のコードを読み、指摘 5 件（中 1、低 4）を個票の対応結果に書いた。公開を止める重さの指摘は無い。
- 利用者が何もしなくても変わる動き 8 件（うち移行の注意に要るもの 5 件）と、読まなかった範囲も個票に書いた。
- コードは変えておらず、テストも実行していない。executor がかけたのは個票への `npx prettier --write` だけである。
- 親の検証では `lint:md:changed` と `lint:fm:changed` が project と cli の両方で成功し、cli の `validate:schema` が失敗した（exit 1）。出力の抜粋には `dct-rulebook.md` の enum coverage が無効（`dct.schema.yaml` の `status` に `ready` と `deprecated` が足りない）とある。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 親の検証の cli の `validate:schema` が失敗している。今回の executor はコードを変えておらず、`dct-rulebook.md` と `dct.schema.yaml` の不一致が監査対象の差分によるものかは evidence からは分からない。公開前に原因と扱いを確かめる必要がある。詳細はログ `parent-validation-attempt-1-cli_validate-schema.log` にある。
- 指摘 1（中）: `--read-only` を記帳した登録簿は、event の `field: read_only` のために 0.22.x の CLI で読めなくなる。変更履歴の「移行の注意」に書くだけにするか、知らない field を無視する読み方へ変えるかの判断が要る。
- 「移行の注意」に要る 5 件（採点の鮮度の扱い、`kata` の誤りの出力先、`register add` の topic の扱い、`catalog validate` の `pm-roles.yaml` の検査、`--read-only` と古い版）が、今の 0.23.0 の変更履歴に書いてあるかは確かめていない。
- 指摘 2（低）: 起票のときの読めない名前の検査は仮の ID `PJR-0000` で調べるため、採番された ID が拒否の規則に当たっても気付かない。既定の設定にそのような規則があるかと、`exec run` の起動前の検査は確かめていない。
- 指摘 5（低）は読んだだけで実行していない。`getMemoizedGradeDate` が返す日付も読んでいない。
- 読まなかった範囲: `tests/` の本文、`src/commands/git.ts` と `src/commands/guarded-push.ts` のオプションの定義より先、`docs/`（schema 4 件の該当の箇所を除く）。`loadEnv` と `doctor` の `.env` の確認の差は、0.22.3 の直しがまだ入っていないことによる差として数えていない。
- 個票の「関連ドキュメント」の wikilink 2 件（`prj-0001:pjr-j54e-kata-confirm-command`、`prj-0001:pjr-1qez-register-batch-section-update`）の ID は、ファイル名から組み立てたもので、frontmatter の `specdojo.id` では確かめていない。親の検証で解決できなければ、ID を直すかインラインコードへ置き換える。

## 4. 進め方

executor は対象の差分の本体コードを読むだけで監査し、結果を個票の対応結果に記録した。完了条件に従い検査は流さず、コードの実行もしていない。
