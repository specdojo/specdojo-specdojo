---
specdojo:
  id: prj-0001:xrr-t-doc-grade-1216-h547-20261217t044225z-e0a5ace9
  type: exec-result
  task_id: T-DOC-GRADE-1216-H547
  mode: review
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-H547/20261217T044225Z-e0a5ace9/plan.md
  started_at: "2026-12-17T04:42:36.833Z"
  completed_at: "2026-12-17T10:49:50.343Z"
  agent: opus-review-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/kata-guide.md
---

# Review Result

## 1. 評価結果の確認

評価結果は最新です。次の 3 つのコマンドを最初と判定直前の 2 回実行し、出力はいずれも空でした。 - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/guides/kata-guide.md --changed-only` - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/guides/kata-guide.md --dependency-changed` - `npx specdojo grade list --target deliverable --path cli:docs/ja/specdojo/guides/kata-guide.md --incomplete` grade は `verdict` が `pass`、`score` が 95、finding は blocker 0 / major 0 / minor 4 / note 0 です（`graded_at`: 2026-12-17T10:40:57.948Z）。plan の「評価結果」の章にある前回の値（`needs-work`、87、major 2 / minor 13）は直す前の内容に対するもので、判定には使っていません。

## 2. 判断根拠

- grade の `done_criteria` は 4 件中 2 件の充足で、DC-002 と DC-004 が未充足です。このため、`verdict` が `pass` でもタスクは完了としません。
- DC-002 は、`関連ドキュメント` の章が [[specdojo:prj-overview-recipe]] を「rulebook / recipe / sample の役割分担の記述例」と紹介している点が未充足です。executor が同レシピを検索しても、当たる記述は見つかりませんでした（F004、F003 の DC-002 分）。
- DC-004 は、`型を作る・直す条件` の章の配置規則と `customer:payment-rulebook` の例が、[[specdojo:id-and-file-naming-standard]] の `型の文書のID` と重複している点が未充足です（F001、F003 の DC-004 分）。
- 前の段 T-DOC-GRADE-1216-R4PR の result と commit 46073f9 の差分を、直す前の版と比べました。変更は対象の 1 ファイルだけで、適用された検証はすべて成功していました。この review では対象文書を変更していません。
- 直した内容のうち、次の点は実装・正本と合っています。`findings` を出せるのは edit だけであること、R4 の項目が No と段の両方の一致でだけ申し送りから除かれること、phase の例の形、`sample-maintenance` の存在です。
- 削った説明（手本の解決順と 100 件の上限、旧入力の非推奨、`kata_locale` の解決順、Slidev の依存・規則・移行）は、[[specdojo:command-reference]] に残っています。
- R4 の確かめは表から申し送りの項目へ移りました。これは runner の実装に合わせた変更で、確かめる欄は残っています。ほかに意味の変わった決まりは見つかりませんでした。
- 確認できなかった範囲は、phase の例を使った `schedule build` と R1〜R5 の実行、Slidev のビルド手順、外部 URL です。未充足の 2 件はこの範囲とは別に確認できているため、`verdict` は `incomplete` です。

## 3. 未充足事項・改善指示

- 直し漏れ（F004、F003 の DC-002 分）: kata-guide の `関連ドキュメント` の章から、[[specdojo:prj-overview-recipe]] への参照を外してください。grade は、レシピの実際の内容に合わせて説明を直す方法も挙げています。今回の採点で初めて出た指摘で、該当の文は直す前からありました。
- 直し漏れ（F001、F003 の DC-004 分）: `型を作る・直す条件` の章の配置規則と `customer:payment-rulebook` の例は、[[specdojo:id-and-file-naming-standard]] への参照に置き換えてください。残すのは、`kata_authority` を使うことと、複数 project で共有でき同梱 kata と衝突しないという理由だけです。直した後に再採点してください。これも今回の採点で初めて出た指摘で、該当の文は直す前からありました。
- 判断が要る（F002、このタスクの完了は妨げない）: `Slidev の kata を検証する` の章を本ガイドに残すか、独立した guide へ分けるかを決めてください。分ける場合は、[[specdojo:command-reference]] からの参照 2 か所と `cli:src/shared/slidev-scaffold.ts` の案内文も更新してください。
- 今回の 4 件の finding に誤検出はありません。前回の F010 は、`vp-ux-user-flow` の `grade_targets` が `deliverable` だけのため誤検出です。
- prj-0001 の `sch-strategy-kata-review-all.yaml` と `sch-strategy-kata-review-calibration.yaml` の R4 の `description` は「主張ごとの確かめの表を result の実施内容に書き」のままです。直した kata-guide（`handoff` に 1 主張 1 項目で書き、申し送りに掲載する）と食い違うため、strategy 側の更新が必要です。
- 判断が要る: executor の `handoff` は `cli:src/exec/evidence.ts` で先頭 100 件だけを残し、超過分は警告なしで切り捨てられます。R4 の主張と指摘の合計が 100 件を超えると記録が失われますが、kata-guide に扱いの定めがありません。まとめ方を guide に書くか、超過を検出する実装にするかを決めてください。
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md` は、`--source` に書ける形の参照先を kata-guide としています。この説明は [[specdojo:command-reference]] の `register` へ移ったため、参照先を直してください。

## 4. approach に応じた確認

fully-guided の方針で確認しました。フェーズ説明が求めた磨き込みは行われています。型（rulebook / recipe / sample）が `_MISSING_` であることの扱いは、前の段の result に残っています。finding のうち DC-002 と DC-004 に当たるものは完了条件に直結するため、完了を妨げます。

## 5. decision

- verdict: incomplete
