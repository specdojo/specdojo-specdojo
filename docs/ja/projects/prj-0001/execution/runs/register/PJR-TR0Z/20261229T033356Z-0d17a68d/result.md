---
specdojo:
  id: prj-0001:xer-pjr-tr0z-20261229t033356z-0d17a68d
  type: exec-result
  task_id: PJR-TR0Z
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-TR0Z/20261229T033356Z-0d17a68d/plan.md
  started_at: "2026-12-29T03:36:54.895Z"
  completed_at: "2026-12-29T03:58:17.206Z"
  agent: terra-executor
  block_reason: "parent validation failed: cli:test-docs"
---

# Edit Result

## 1. 実施内容

- 日英の `nfr-recipe` を更新し、分冊ごとの測定表の列と性能の計測条件の記入先を、確定済みの rulebook・sample・template に合わせました。信頼性・可用性の記録先や、他の分冊で必要な列も明記しました。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/nfr-recipe.md`: 分冊ごとの測定表の列と性能の計測条件を確定済みの型に合わせ、翻訳元ハッシュを更新しました。
- `cli:docs/ja/specdojo/recipes/nfr-recipe.md`: 分冊ごとの測定表の列と性能の計測条件の記入先を確定済みの型に合わせました。

## 3. 申し送り

- 照合範囲では recipe は確定してよいと判断した。信頼性・可用性・性能の列の差異を修正し、他の分冊の追加列も明示した。入口は分冊共通 recipe の対象外。最終的な確定は indie が行う。
- 既存文書の章・列・ID の決まりの変更を要する案は見つかっていない。CHANGELOG 案: 非機能要件の分冊共通 recipe の測定表の列と性能の計測条件の記入先を rulebook・sample・template に合わせた。

## 4. 進め方

日英の recipe を rulebook・sample・template と照合し、測定表の列、計測条件、検証先、記録先を整えました。入口は分冊共通 recipe の対象外とし、最終的な確定判断は indie に委ねます。
