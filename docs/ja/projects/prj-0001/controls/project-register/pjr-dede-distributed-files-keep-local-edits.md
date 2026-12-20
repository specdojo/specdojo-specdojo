---
specdojo:
  id: prj-0001:pjr-dede-distributed-files-keep-local-edits
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T07:05:45Z"
  due_on: "2026-12-24"
  derived_from:
    - prj-0002:PJR-MCWT
---

# PJR-DEDE 意図して残した配布ファイルの違いを記録できず、doctor が原本との違いを出し続ける

## 1. 課題内容

update --files-only・doctor は、利用者が理由をもって残した手直し（共有の settings・opencode の agent など）を、古い写しと同じく原本との違いとして示し続ける。意図して残したことを記録し、本当に古い写しだけを知らせる手段がほしい。

## 2. 入力

- 現象（prj-0002、0.19.0、2026-12-20）: 配ったファイルを 0.19.0 の原本に揃えたあと（prj-0002 の 9622bed79）、doctor が『[!!] distributed files 8 file(s) differ from specdojo 0.19.0 (0 unchanged since distributed, 0 edited locally, 8 of unknown origin)』を出し続ける。中身は prj-0001 と共有する手直しとして残すと決めた .specdojo/claude/settings.edit・report・review.json と .opencode/agents/ の executor・reporter・review-executor、および足さないと決めた settings.orchestrator.json と copilot の snippet 2 つ。
- 困ること: 意図して残したものと本当に古くなった写しが同じ表示に混ざり、次の版で原本が変わっても気づきにくい。prj-0001 でも同じ表示になるはず（共有の手直しは同じ）。
- 望む形の例（prj-0001 で決める）: (a) update --files-only で写しごとに『手元の版を残す』を選ぶと distributed-files.json にその時の手元の hash と版を記録し、以後は原本か手元の版が変わったときだけ知らせる、(b) 『足さない』と決めた新しいファイルも記録して not in this repository を出さない。
- 担当と期限は prj-0001 の側で決める。
- 仕分け（2026-12-20、specdojo-orchestrator）: 優先度の案は medium（今は medium）。理由: prj-0002 からの issue。prj-0001 の doctor でも同じ表示（9 files differ、うち 8 は出どころ不明）が出ている。受け付けて着手する。担当 DEV・期限 2026-12-24（indie）。

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

- 利用者が理由をもって残した配布ファイルの手直しを `.specdojo/distributed-files.json` に記録できるようにする。記録には、残した時点の手元の中身の hash、そのときの原本の hash、specdojo の版、理由（短い文）を持たせる。記録の操作は specdojo のコマンドで行い（`update --files-only` の選択か、専用のサブコマンドかは実装で決めて理由を個票の対応結果に書く）、手で JSON を書かせない。
- 「足さない」と決めた新しい配布ファイルも、同じ記録に理由付きで残せるようにする。
- `doctor` と `update --files-only` は、残すと記録したファイルを「原本と違う」として数えない。次のどちらかのときだけ知らせる: 原本の中身が記録の時点から変わった（新しい版で原本が変わった）、または手元の中身が記録の hash から変わった。足さないと記録したファイルは「not in this repository」として出さず、原本が変わったときだけ知らせる。知らせの文に、記録した理由と見直し方を添える。
- 記録の書式の変更は、今の `version: 1` の記録を読めるまま足す（後方互換）。古い版の CLI が新しい記録を読んで壊れないことも確かめる。書式を変えるなら、コマンドリファレンスの「約束ごとの一覧」で `distributed-files.json` の扱いを確かめ、要れば行を足す。
- テスト: 残す記録・足さない記録・原本が変わったとき・手元が変わったとき・古い記録の読み込みを、単体テストで確かめる。cli で `npm run typecheck`、`npm run lint:ts` と足したテストを通し、`npm test` は親の検証で通す。
- 文書: `doctor` と `update` の説明（コマンドリファレンスの導入と設定の群など）に、残す・足さないの記録の仕方と、知らせが出る条件を短く書く。
- 確かめ: 統合の後にオーケストレーターが、prj-0001 の手元の 8 件（共有の claude の settings 3 つ、opencode の agent 3 つ、settings.orchestrator.json、copilot の snippet）を新しいコマンドで記録し、`doctor` の distributed files の表示が消えることを確かめる。この記録の反映（保護された設定の隣のファイルを変える）は indie の承認のもとで行う。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
