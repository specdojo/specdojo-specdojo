---
specdojo:
  id: prj-0002:pjr-qn3p-lp-links-after-repo-split
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-10T14:26:42Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-10T22:06:18Z"
  conclusion: LP の GitHub のリンクを specdojo/specdojo-cli に、製品の文書のリンクを docs.specdojo.org/ja/ に向け直し、specdojo-lp の develop へ統合した
  derived_from:
    - PJR-1FEH
---

# PJR-QN3P LP の製品の文書と GitHub へのリンクを分割後の置き場へ向ける

## 1. 概要

specdojo-lp の src/lib/links.ts が、分割前の旧リポジトリの GitHub Pages（specdojo.github.io/specdojo）と GitHub（specdojo/specdojo）を指している。分割後の正しい置き場（docs.specdojo.org など）を確かめ、リンクを向け直す

## 2. 入力

- 2026-12-10 時点の specdojo-lp の src/lib/links.ts: githubUrl は <https://github.com/specdojo/specdojo>、docsBase は <https://specdojo.github.io/specdojo/ja/> で、quickStartUrl など 6 つの文書へのリンクが docsBase から作られる
- 2026-12-10 に確かめた応答: 旧の <https://specdojo.github.io/specdojo/ja/specdojo/guides/quick-start-guide.html> と <https://github.com/specdojo/specdojo> は 200 を返す。<https://docs.specdojo.org/ja/specdojo/guides/quick-start-guide.html> と <https://github.com/specdojo/specdojo-cli> も 200 を返す。旧リポジトリ specdojo/specdojo は凍結しており、旧の置き場の文書は更新されない
- 利用者の判断（2026-12-10）: 製品の文書は docs.specdojo.org に載る前提で、LP のリンクの置き場を確かめて直す todo を起票する。prj-0001 からの知らせ PJR-1FEH を読んだ際に気づいた
- 向け先（GitHub のリンクを specdojo-cli にするか、組織のページにするかなど）は、prj-0001 の分割の方針（PJR-S3PZ）と docs.specdojo.org の構成を確かめて決める。決められないときは `_UNDECIDED_` として残し、個票の対応結果に候補を書く

## 3. 完了条件

- specdojo-lp の `src/lib/links.ts` の `githubUrl` と `docsBase` が、分割後の置き場を指している。
  - `docsBase` は、docs.specdojo.org の同じ文書を指す形にする。
  - `githubUrl` の向け先は、prj-0001 の分割の方針（PJR-S3PZ）を確かめて決める。
- `docsBase` から作る 6 つのリンク（quickStartUrl・registerGuideUrl・commandReferenceUrl・overviewGuideUrl・directoryLayoutUrl・orchestratorGuideUrl）が、それぞれ 200 を返す。executor の sandbox では外へつながらないため、統合の後に orchestrator が確かめる。
- 向け先を決められないときは `_UNDECIDED_` として残し、候補とその理由を個票の対応結果に書く。
- specdojo-lp の `CHANGELOG.md` の `## Unreleased` に、この変更を 1 行で足している。公開済みの版の節は変えない。
- 変えるのは、specdojo-lp の `src/lib/links.ts` と `CHANGELOG.md`、個票の対応結果だけとする。変更は specdojo-lp の `develop` へ入る。
- specdojo-lp の format-check・lint-md・lint-ts・typecheck・build が、親の検証として通る。

## 4. 作業内容

| No  | 作業                                                   | 担当                  | 状態 | メモ                       |
| --- | ------------------------------------------------------ | --------------------- | ---- | -------------------------- |
| 1   | 分割後の文書と GitHub の置き場を確かめ、向け先を決める | DEV                   | done | 実施済み                   |
| 2   | `src/lib/links.ts` の `githubUrl` と `docsBase` を直す | DEV                   | done | 実施済み                   |
| 3   | CHANGELOG の `## Unreleased` に 1 行足す               | DEV                   | done | 実施済み                   |
| 4   | 6 つのリンクが 200 を返すことを確かめる                | specdojo-orchestrator | done | 2026-12-11 に 6 件とも 200 |

## 5. 対応結果

- 向け先の決定: PJR-S3PZ で製品のリポジトリは `specdojo/specdojo-cli`、文書サイトは `docs.specdojo.org` に移った。旧 `specdojo/specdojo` は凍結点のまま残るため、`githubUrl` は `https://github.com/specdojo/specdojo-cli`、`docsBase` は `https://docs.specdojo.org/ja/` とした。`_UNDECIDED_` は無い。組織のページ `https://github.com/specdojo` は候補だったが、LP の導線は製品のソースと issue に着くことが目的のため採らなかった。
- 変更: specdojo-lp の `src/lib/links.ts`（2 行）と `CHANGELOG.md` の `## Unreleased`（1 行）。6 つのリンクのパスは変えていない。
- 確かめ（specdojo-orchestrator、2026-12-11）: specdojo-lp の `develop`（762a01d）で、82a4abc からの差分が `src/lib/links.ts` の 2 行と `CHANGELOG.md` の `## Unreleased` の 1 行だけであることを確かめた。`docsBase` から作る 6 つのリンクと `githubUrl` はどれも 200 を返した。向け先は PJR-S3PZ の結論（CLI を specdojo-cli へ移す）と合う。親の検証で specdojo-lp の 5 件が passed になり、統合の後に specdojo-lp で同じ 5 件を流して通った。
- 残課題: なし。

## 6. 関連ドキュメント

- [[prj-0002:pjr-1feh-docs-site-moves-to-projects-site]]: 読んだ際にこの件に気づいた知らせ
