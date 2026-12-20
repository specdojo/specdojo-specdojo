---
specdojo:
  id: prj-0001:pjr-dede-distributed-files-keep-local-edits
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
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

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
