---
specdojo:
  id: prj-0002:pjr-rf1s-cspe-japanese-name
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: easy
  owner: BA
  registered_at: "2026-12-09T14:28:48Z"
  due_on: "2026-12-17"
  block_reason: "resumed executor target path is absent from the cumulative worktree diff: specdojo-lp:CHANGELOG.md (CHANGELOG.md); specdojo exec run --register PJR-RF1S --worktree --resume --resume-from executor (add…"
  derived_from:
    - PJR-B3W9
---

# PJR-RF1S LP の CSpE に日本語の表記「継続的仕様工学」を加える

## 1. 概要

specdojo-lp の Hero・「これから」・ページの description の CSpE を「継続的仕様工学（Continuous Specification Engineering; CSpE）」の形にし、見出しの訳を「継続的仕様工学」にそろえる。PJR-B3W9 の親の検証の確かめにも使う

## 2. 入力

- 利用者の判断（2026-12-09）: CSpE に日本語の表記「継続的仕様工学」を加える。書き方は日本語を前に出し、「継続的仕様工学（Continuous Specification Engineering; CSpE）」の形にする
- 利用者の判断（2026-12-09）: 「これから」の見出しの訳「継続的仕様エンジニアリング」を「継続的仕様工学」に改め、LP の中の訳をそろえる
- 2026-12-09 時点の表記: Hero（src/components/sections/Hero.astro）・「これから」の本文（src/components/sections/Roadmap.astro）・ページの description（src/pages/index.astro）は「Continuous Specification Engineering（CSpE）」、「これから」の見出しは「CSpE（継続的仕様エンジニアリング）」
- この todo の run を、PJR-B3W9 の確かめ（specdojo-lp の検証が親の検証として流れること）に使う（利用者の判断、2026-12-09）

## 3. 完了条件

- specdojo-lp の次の 3 か所の「Continuous Specification Engineering（CSpE）」が、「継続的仕様工学（Continuous Specification Engineering; CSpE）」の形になっている。日本語の表記を前に出し、英語の名称と略称は括弧の中に `;` で区切って並べる。
  - Hero の説明の段落（`src/components/sections/Hero.astro`）。
  - 「これから」の CSpE の本文（`src/components/sections/Roadmap.astro`）。
  - ページの `description`（`src/pages/index.astro`）。
- 「これから」の CSpE の見出しが「CSpE（継続的仕様エンジニアリング）」から「CSpE（継続的仕様工学）」に変わり、specdojo-lp の `src` に「継続的仕様エンジニアリング」が残っていない。
- specdojo-lp の `CHANGELOG.md` の `## Unreleased` に、この変更を 1 行で足している。公開済みの版の節は変えない。
- 変えるのは、specdojo-lp の上の 3 ファイルと `CHANGELOG.md`、個票の対応結果だけとする。変更は specdojo-lp の `develop` へ入る。
- specdojo-lp の format-check・lint-md・lint-ts・typecheck・build が、親の検証として通る。executor の sandbox でこれらを流せないときは、evidence の `validations` に `requires_human` と記録してよい（`not_run` にしない）。親の検証として流れたかどうかは、統合の後に orchestrator が run の記録で確かめる。

## 4. 作業内容

| No  | 作業                                                                | 担当                  | 状態 | メモ              |
| --- | ------------------------------------------------------------------- | --------------------- | ---- | ----------------- |
| 1   | Hero・「これから」の本文・ページの description の表記を改める       | BA                    | done | 実施済み          |
| 2   | 「これから」の見出しの訳を「継続的仕様工学」にそろえる              | BA                    | done | 実施済み          |
| 3   | CHANGELOG の `## Unreleased` に 1 行足す                            | BA                    | done | 実施済み          |
| 4   | specdojo-lp の検証が親の検証として流れたことを run の記録で確かめる | specdojo-orchestrator | open | PJR-B3W9 の確かめ |

## 5. 対応結果

Hero・「これから」の本文・description を「継続的仕様工学（Continuous Specification Engineering; CSpE）」の形に改め、「これから」の見出しを「CSpE（継続的仕様工学）」にした。`CHANGELOG.md` の `## Unreleased` に 1 行足した。specdojo-lp の検証は親の検証で流れる。作業 4 は orchestrator が統合後に確かめる。

## 6. 関連ドキュメント

- [[prj-0002:pjr-b3w9-exec-defaults]]: この run で、specdojo-lp の検証が親の検証として流れることを確かめる
