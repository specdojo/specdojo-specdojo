---
specdojo:
  id: prj-0001:xer-t-kata-contract-testing-3q3h-20261213t162850z-1b40d96e
  type: exec-result
  task_id: T-KATA-CONTRACT-TESTING-3Q3H
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-KATA-CONTRACT-TESTING-3Q3H/20261213T162850Z-1b40d96e/plan.md
  started_at: "2026-12-13T16:29:25.345Z"
  completed_at: "2026-12-13T16:33:29.362Z"
  agent: opus-executor
  execution: agent
  approach: sample-maintenance
  targets:
    - cli:docs/ja/specdojo/samples/cbt-consistency-sample.md
    - cli:docs/ja/specdojo/samples/cbt-consistency-sample.md
---

# Edit Result

## 1. 実施内容

- &lt;code&gt;cli:docs/ja/specdojo/samples/cbt-consistency-sample.md&lt;/code&gt; を新規作成しました。
- &lt;code&gt;cbt-consistency-rulebook&lt;/code&gt; に基づき、4 つのセクションと 7 行の比較表（互換性、洗練、後方互換性、妥当性を含む）で構成されています。
- 文字数は frontmatter を除き、空白や表の区切り行を除いて約 2,200 字です。
- &lt;code&gt;prettier&lt;/code&gt; および &lt;code&gt;markdownlint&lt;/code&gt; の検査に合格しています。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/samples/cbt-consistency-sample.md`: 契約の整合性の確認（Contract-Based Testing）の完成例として、駄菓子屋の販売管理 CLI を題材とした sample 文書を新規作成しました。

## 3. 申し送り

- `based_on` に `cbt-contracts` が含まれていません。&lt;code&gt;cbt-consistency-rulebook&lt;/code&gt; では必須とされていますが、plan により同じ track 内の他の新しい型への参照が禁止されていたためです。&lt;code&gt;specdojo:cbt-contracts-sample&lt;/code&gt; が完成した後に、`based_on` へ追加してください。
- CI ジョブ名（`contract-check`, `typecheck`, `deploy-check`, `trace-check`, `openapi-diff`）および確認記録の場所 `records/contract-review/` は、ソース文書で定義されていない仮定の名称です。
- 本部 API の破壊的変更を判断する役割は、&lt;code&gt;ifx-api-sample&lt;/code&gt; で本部側の窓口が特定されていないため、`_UNDECIDED_` としています。
- rulebook への提案（適用はしていません）: 推奨 Frontmatter 項目において、`based_on` が policy sample のみを引用できるようにし、展開された版の範囲チェックがどの手段（この sample では `schema 検証` として扱っています）に属するかを明記することを推奨します。
- `based_on` omits `cbt-contracts`: the rulebook requires it, but the plan forbids referencing other new-type samples in the same track. Add `specdojo:cbt-contracts-sample` to `based_on` after that sample is finalized.
- The CI job names (`contract-check`, `typecheck`, `deploy-check`, `trace-check`, `openapi-diff`) and the confirmation-record location `records/contract-review/` are illustrative assumptions not defined by any source document.
- The role that judges breaking changes to the HQ API is left `_UNDECIDED_` because ifx-api-sample has not identified the HQ contact.
- Rulebook change proposal (not applied): in 推奨 Frontmatter 項目, allow `based_on` to cite only the policy sample, and state which 手段 a deployed-version-range check belongs to (this sample treats it as `schema 検証`).

## 4. 進め方と型の適用

&lt;code&gt;cbt-policy-sample&lt;/code&gt; を参照しつつ、&lt;code&gt;cbt-consistency-rulebook&lt;/code&gt; の構成に従って、駄菓子屋の販売管理 CLI を題材とした完成例を作成しました。`_UNDECIDED_` を用いて未確定事項を扱い、執筆標準に従って記述しています。
