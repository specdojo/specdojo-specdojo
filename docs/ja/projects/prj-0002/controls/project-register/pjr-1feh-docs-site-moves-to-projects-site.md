---
specdojo:
  id: prj-0002:pjr-1feh-docs-site-moves-to-projects-site
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: note
  item_status: done
  priority: medium
  registered_at: "2026-12-10T12:58:44Z"
  completed_at: "2026-12-11T13:34:27Z"
  conclusion: "運用メモの「ブランチと置き場」へ移した（prj-0002 の文書は projects.specdojo.org、LP の製品の文書は docs.specdojo.org の「プロダクト: lp」）"
  derived_from:
    - prj-0001:PJR-56GF
---

# PJR-1FEH prj-0002 の文書の公開先が docs.specdojo.org/next から projects.specdojo.org へ移る

## 1. メモ

prj-0001 の PJR-56GF で、specdojo-specdojo から project の文書のサイト（projects.specdojo.org）を公開し、prj-0002 の文書も載せる。公開の後、PJR-2TQS で docs.specdojo.org/next から prj-0002 と specdojo-lp の製品の文書の重ねを外す（期限 2026-12-17）

## 2. 入力

- prj-0001 の利用者の判断（2026-12-10）: docs.specdojo.org は製品の文書だけにし、project の文書（prj-0001・prj-0002）は specdojo-specdojo から公開する別のサイト（projects.specdojo.org）で読む。docs.specdojo.org/next には prj-0002 を載せない
- prj-0002 の側でお願いしたいこと: 公開先の URL（docs.specdojo.org/next/ja/projects/prj-0002/ など）を書いている文書や運用メモがあれば直す。specdojo-lp の製品の文書を新しいサイトに載せたいかの希望があれば、prj-0001 の PJR-56GF へ伝える
- 順番: PJR-56GF（新しいサイトの公開）の後に PJR-2TQS（docs.specdojo.org/next からの重ねの撤去）を行う。どちらも担当は prj-0001 の DEV、期限は 2026-12-17

## 3. 背景・文脈

prj-0001 の利用者の判断（2026-12-10）で、docs.specdojo.org は製品の文書だけにし、prj-0002 の文書は projects.specdojo.org で読むことになった。prj-0002 の側への影響を確かめるために残す。

- 2026-12-10 に確かめた時点で、prj-0002 の文書・運用メモ・実行記録・specdojo-lp に `docs.specdojo.org` の URL は無く、直す URL は無い。
- 運用メモの「ブランチと置き場」には、specdojo-cli の `deploy.yml` が `project/prj-0002/develop` から prj-0002 の文書を重ねるという記述があり、PJR-2TQS の後に古くなる。
- specdojo-lp の製品の文書（`docs/ja/product` の 2 件）は、今は `deploy.yml` で docs.specdojo.org/next に重ねられており、PJR-2TQS で外れる。

## 4. フォローアップ

- PJR-2TQS（docs.specdojo.org/next からの重ねの撤去）が終わったら、運用メモの「ブランチと置き場」の文書サイトの記述を、projects.specdojo.org から公開する形に書き直す。直したら、移した先を書いてこの note を close する（indie の判断、2026-12-10）。
- 気づいた別の件（LP のリンクが旧リポジトリの置き場を指す）は PJR-QN3P で扱う。
- specdojo-lp の製品の文書は、projects.specdojo.org ではなく docs.specdojo.org にプロダクトごとのメニュー（cli・lp）で載せる（indie の判断、2026-12-10）。PJR-2TQS で LP の製品の文書を外さないよう、prj-0001 の PJR-MJMJ で依頼した。

- PJR-MJMJ の 3 つの依頼は prj-0001 の利用者がすべて受け、PJR-2TQS で反映された（2026-12-11 close）。確かめた結果（2026-12-11）: <https://docs.specdojo.org/next/ja/projects/prj-0002/> は 404、<https://docs.specdojo.org/next/ja/product/specdojo-lp/> は 200、<https://projects.specdojo.org/ja/projects/prj-0002/> と運用メモのページは 200。LP の製品の文書が stable に出るのは cli の次のリリースから。運用メモの「ブランチと置き場」は書き直し済み（2881e792）。

## 5. 関連ドキュメント

- [[prj-0002:pm-orchestrator-playbook]]: PJR-2TQS の後に書き直す運用メモ
- [[prj-0002:pjr-qn3p-lp-links-after-repo-split]]: 読んだ際に気づいた LP のリンクの件
