---
specdojo:
  id: prj-0001:xer-pjr-bqxf-20261221t123349z-98ab123e
  type: exec-result
  task_id: PJR-BQXF
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-BQXF/20261221T123349Z-98ab123e/plan.md
  started_at: "2026-12-21T12:35:19.740Z"
  completed_at: "2026-12-21T12:49:19.374Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-unit"
---

# Edit Result

## 1. 実施内容

- 再採点で前回の指摘が本文と照らされないまま写される問題に対し、前回の指摘の再掲に今の本文にある `QUOTE` を必須とした。根拠の無い再掲は結果から外し、件数を `previous_findings`（`shown`・`restated`・`dropped`）と警告に残す。
- 指摘が 5 件以上で、その 9 割以上が前回と同じ文のときに `grade run` と `grade apply` が警告するようにした。`grade run --without-previous-findings` を追加し、grade plan は前回の指摘の行の文（`anchor`）を示さないようにした。
- executor の個別テスト（6 ファイル 164 件）、markdownlint、`catalog validate` は通過した。runner の `npm run test:unit`（cli）は `tests/src/grade/` 以外の `tests/src/shared/command-shape.test.ts` で失敗した。このテストはコマンド形のスナップショット比較で、新しいオプション `--without-previous-findings` の追加が原因である可能性があるが、evidence の抜粋だけでは断定できない。
- 実際の採点者（luna）での再採点確認は `requires_human` として未実施である。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference-grade.md`: `--without-previous-findings`、`previous_findings`、警告、`QUOTE` による照合の説明を追記した。
- `cli:docs/specdojo/schemas/v1/grade-result.schema.yaml`: スキーマに任意の `previous_findings` を追加した。
- `cli:src/grade/apply.ts`: 結果の反映時に前回の指摘の照合を行い、外した件数と同文が多い場合の警告、`previous_findings` の記録を追加した。
- `cli:src/grade/command-run.ts`: `grade run` に `--without-previous-findings` オプションを追加した。
- `cli:src/grade/plan.ts`: plan に渡す前回の指摘から行の文（`anchor`）を除いた。
- `cli:src/grade/run.ts`: `grade run` が前回の指摘の照合と警告、`previous_findings` を扱うようにし、前回の指摘を渡さない指定に対応した。
- `cli:src/shared/grade-result.ts`: grade result の型に任意の項目 `previous_findings`（`shown`・`restated`・`dropped`）を追加した。
- `cli:tests/src/grade/finding-cause.test.ts`: 前回の指摘の扱いの変更に合わせてテストを更新した。
- `cli:tests/src/grade/finding-location.test.ts`: 前回の指摘の照合と行の文を示さない変更に合わせてテストを更新した。
- `cli:tests/src/grade/grade.test.ts`: plan に行の文が出ないこと、`previous_findings` の記録、警告のテストを追加・更新した。
- `cli:src/grade/previous-findings.ts`: 新規。前回の指摘の再掲を今の本文の `QUOTE` で照合し、根拠の無いものを外す処理と、前回と同じ文が多いときの判定を実装した。
- `cli:tests/src/grade/previous-findings.test.ts`: 新規。照合、外した件数、同文が多い警告の単体テストを追加した。

## 3. 申し送り

- runner の `npm run test:unit`（cli）が `failed`。抜粋では `tests/src/shared/command-shape.test.ts` のスナップショット差分（`--work-dir &lt;directory&gt;` 付近）が見えている。新しい `--without-previous-findings` の追加でスナップショットの更新が要る可能性があるので、ログ `parent-validation-attempt-1-cli_test-unit.log` で確認し、互換を壊さない追加なら `-u` で更新する。
- luna での `kinuya-accounting-bac-sample` の再採点は未実施で、写しが減るかは未確認。
- 次のアクション: 統合の後、luna で kinuya-accounting-bac-sample を再採点し、`previous_findings` と警告を確かめる。plan に行の文を示さない変更で写しにくくなるかは、実際の採点者で未確認である。
- 限界: 機械で確かめるのは引用が今の本文にあることまでで、引用した行と指摘の中身が合うかは判定しない。4 回目の bac の記録は引用がすべて本文にあるため、今回の照合だけでは 1 件も外れず、警告（16/16）だけが出る。
- 限界: 指摘がすべて外れた文書は level が戻り `pass` になりうる。警告と `previous_findings.dropped` を見て、別の採点者で採点し直す。
- 採点者の割り当て（保護された設定）は変えていない。2026-12-01〜21 の再採点で前回と同じ文の指摘の割合は luna 56%、sol 55%、opus 66%、sonnet 57% で、平均からは見直しが要るとは言えない。出力の形の崩れと見落としの差は、上の再採点の結果と合わせて判断する。
- CHANGELOG に書く事項（追加）: `grade run --without-previous-findings`、grade result の任意の項目 `previous_findings`（`shown`・`restated`・`dropped`）、指摘が 5 件以上でその 9 割以上が前回と同じ文のときの警告。
- CHANGELOG に書く事項（変更）: 前回の指摘の再掲は今の本文にある `QUOTE` が無ければ結果に入れず件数を警告する。grade plan は前回の指摘の行の文（`anchor`）を示さない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script が無い。個票には Markdown リンクを書いていない）
- 人の確認が必要: `luna での kinuya-accounting-bac-sample の再採点（grade run）`（実際の採点者で、写しが減るかと `previous_findings`・警告の出方を確かめる。agent の起動と利用枠が要る）

## 4. 進め方

個票の観測と `cli:src/grade/plan.ts` の仕組みを手掛かりに、機械で確かめられる範囲（引用が今の本文にあること）を再掲の条件にした。写しの疑いは警告と `previous_findings` で見えるようにし、採点者の割り当て（保護された設定）は変えなかった。
