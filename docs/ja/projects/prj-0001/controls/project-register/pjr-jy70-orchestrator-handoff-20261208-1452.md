---
specdojo:
  id: prj-0001:pjr-jy70-orchestrator-handoff-20261208-1452
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: handoff
  item_status: done
  priority: medium
  registered_at: "2026-12-08T14:52:21Z"
  due_on: null
  completed_at: "2026-12-10T22:14:47Z"
  conclusion: 受け取った。ZW0K（0.15.1）・HCGS は close、orch-npm-scripts は取り込み済み。MXQB・PST5 は question として開いたまま
---

# PJR-JY70 オーケストレーターの引き継ぎ（2026-12-08 14:52 UTC）

## 1. 引き継ぎ元と先

- 元: `specdojo-specdojo` の新しい Dev Container の Claude Code（Opus 5.5）のオーケストレーターのセッション（2026-12-08 夜）。PJR-VC41 を受け取り、PJR-S3PZ の作業 8〜10 と、そこで見つかった PJR-A9S4 の直しを行った。
- 先: 次のオーケストレーターのセッション（LLM は問わない）。受け取ったら、受け取った主体を `--by` にして close する。

## 2. 有効な承認の範囲

- PJR-VC41 の承認の範囲（push は `guarded-push` だけで、送るたびに `--dry-run` で示して承認を得る。旧リポジトリは凍結のまま。claude 3 本・agy 1 本・codex 可・Fable は名前の指定で）を引き継ぐ。
- 2026-12-08 の利用者の決定: 直した CLI は 0.15.1 の公開の前に、`specdojo-cli` の `npm link` で `specdojo-specdojo` へ当てて試す。今は `node_modules/specdojo` が `specdojo-cli` を指す symlink になっている（`package-lock.json` は変えていない）。
- この夜に push・公開・feature ブランチの取り込みはしていない。PJR-NTFS（実行記録の移行）は利用者の承認の前のため流していない。

## 3. 進行中

- review の項目:
  - [[prj-0001:pjr-5tzs-kata-presets-by-scale|PJR-5TZS]] 規模別の kata の組を用意する
  - [[prj-0001:pjr-6xyd-oss-outreach-plan|PJR-6XYD]] v0.10.0 の後の普及の計画を作る
  - [[prj-0001:pjr-aqje-civic-guide-glossary|PJR-AQJE]] シビックテック入門ガイドに用語の説明とリンクを足す
  - [[prj-0001:pjr-r6xc-overview-guide-refresh-against-philosophy|PJR-R6XC]] 全体概要ガイドの SpecDojo Unit と基本的な流れを今の仕組みに合わせ、philosophy と突き合わせる
  - [[prj-0001:pjr-v681-bes-task-ready-selected-refine-grade|PJR-V681]] 代表の bes-task-ready-selected を、grade の指摘で磨き込む
  - [[prj-0001:pjr-vehx-sf-index-rework-grade-findings|PJR-VEHX]] sf-index を grade の指摘で手直しする（P-06 の境界のずれとテスト対象との照合）
  - [[prj-0001:pjr-x1rw-bes-index-rework-grade-findings|PJR-X1RW]] bes-index を grade の指摘で手直しする（イベントからのテストの網羅）
  - [[prj-0001:pjr-y2x4-sysd-critical-flows-conformance|PJR-Y2X4]] 重要フローの実装・運用への適合を確かめる（sysd-critical-flows の CF-U02〜04）

## 4. 判断待ち

- 開いている question:
  - [[prj-0001:pjr-hcgs-conventions-template-wikilink|PJR-HCGS]] plan の規約の写しのテンプレートへの参照を wikilink にするか
  - [[prj-0001:pjr-mxqb-gui-wireframe-design-rules|PJR-MXQB]] GUI のワイヤーフレームとデザインのルールをどの型で定めるか
  - [[prj-0001:pjr-pst5-docs-site-auth-and-delivery|PJR-PST5]] 文書サイトの閲覧の認証と配信（構築環境・配信先・公開範囲）をどうするか
  - [[prj-0001:pjr-zw0k-release-0-15-1-timing|PJR-ZW0K]] PJR-A9S4 の直しを 0.15.1 で出すか、いつ push するか

## 5. 注意点

- この夜にしたこと:
  - PJR-A9S4（plan の規約の写しの `cli:docs/...` を対象と数えて、cli を変えない `exec run` がすべて waiting になる不具合）を `exec run` で直し、`specdojo-cli` の `develop`（`fdd14f5`）へ統合して close した。
  - 直した CLI を `npm link` で当てて PJR-JSEY を `--resume` し、review まで通ったため close した。`grade run`（運用メモ、needs-work 84 点）も通った。
  - PJR-S3PZ の作業 8・10 を done、9 を in-progress（文書サイトの組み立てのログの警告の確認が残り）にした。
  - PJR-4FZY に分割の後の指摘 SPL-01〜06 を足した。PJR-30W3（移行の入口が symlink 経由で何もしない）を起票した。
  - `package.json` の orch の script（移行漏れ）を `feature/prj-0001/orch-npm-scripts`（`a146f92b`）に commit した。push も取り込みもしていない。
  - オーケストレーターのメモ 60 件を新しいパスへ写し、旧パスを指す 1 件を直した。
- `specdojo-cli` の `develop` は origin より 4 commit 進んでいる（A9S4 の 2 件と JSEY の中身の無い merge 2 件）。push と 0.15.1 は PJR-ZW0K で利用者が決める。
- `npm link` を外すか 0.15.0 に戻すと、PJR-A9S4 の不具合が戻る。`exec run` を流す前に `readlink -f node_modules/specdojo` を確かめる。
- symlink 経由で `node node_modules/specdojo/dist/migrations/migrate-records.js` を流すと何もせずに終わる（PJR-30W3）。PJR-NTFS を流すときは実体のパスから流す。`--dry-run` の見積もりは run-dirs の段で 1 件の移動と 2 件の書き換えだけだった。
- 朝に利用者へ聞くこと: PJR-ZW0K（0.15.1 と push）、PJR-HCGS（規約の参照の wikilink 化）、PJR-NTFS を流してよいか、S3PZ の利用者の作業（13・20・24）。
- 2026-12-09 の夜の後半:
  - PJR-HCGS を利用者の決定で close した（規約の写しの参照は wikilink にしない）。
  - 利用者と決めた方針で PJR-C9ST を起票・実行・close した。exec のテンプレートと schema を実行中の CLI のパッケージから読み、規約の写しには `specdojo:<path>` で記録し、渡すときに `node_modules/specdojo/...` などの開けるパスへ直す（`specdojo-cli` の `ce6c768`）。JSEY の smoke で、新しい写し `a7b288b5` と渡す文面を確かめた。
  - C9ST の run は一度 waiting になった。executor の手元のテスト 10 件の失敗は agent の環境の `SPECDOJO_REPO_*` によるもので、PJR-4FZY に SPL-07 として足した。
  - C9ST の残課題（対応結果 5.3）: doc index の `[[specdojo:<id>]]` が prj-0001 では `cli:` へ引き当たる件、`docs/ja/specdojo/defaults/` を同梱から読むか、`repos` の名前に `specdojo` を予約するか。
  - `specdojo-cli` の `develop` は origin より 6 commit 進んでいる（A9S4・C9ST と JSEY の merge を含む）。0.15.1 には C9ST も入る。PJR-ZW0K の判断の材料にする。

## 6. 関連ドキュメント

- [[prj-0001:pjr-s3pz-move-to-split-repos|PJR-S3PZ]]（移す作業）
- [[prj-0001:pjr-a9s4-plan-convention-refs-not-product-targets|PJR-A9S4]]（この夜の直し）
- [[prj-0001:pjr-4fzy-post-split-audit-cleanup|PJR-4FZY]]（移した後に直すもの）
- [[prj-0001:pjr-ntfs-notice-records-migration-0-15|PJR-NTFS]]・[[prj-0001:pjr-30w3-migration-entry-symlink-noop|PJR-30W3]]（実行記録の移行）
