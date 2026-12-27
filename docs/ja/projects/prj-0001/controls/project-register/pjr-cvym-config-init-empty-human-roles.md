---
specdojo:
  id: prj-0001:pjr-cvym-config-init-empty-human-roles
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T14:02:23Z"
  commit_type: fix
  commit_scope: init
---

# PJR-CVYM config init が最初の人を roles が空のまま登録し、名簿の決まりに合わない

## 1. 課題内容

config init と init は最初の人を roles: [] で登録し、pm-roles.yaml も作らない。pm-members の rulebook は人の roles を 1 件以上とし、[] を禁じている

## 2. 入力

- 由来: prj-0002:PJR-TNN6 の導入の確かめで見つけた（2026-12-27、specdojo 0.22.0）。利用者（indie）が起票を承認した。手元の使い捨てのリポジトリでも同じ結果だった
- 作られる名簿: `display_name` は Project Owner、roles は []。schema は [] を通すため、検査では見つからない
- 決まり: pm-members-rulebook は「人間 member を roles: [] で記載する」を禁止事項に挙げ、roles は pm-roles.yaml にある Role code を 1 件以上とする
- 困ること: 担当を PO にして起票しても、名簿の上では誰の役割でもない。利用者は `display_name` から PO の役割があると受け取った
- PJR-G434 で、quick start に「init が作る pm-members.yaml の roles は空」「pm-roles.yaml は後から作る」と書いた。今の動きを前提にした案内のため、直すときは一緒に見直す
- 決定（indie、2026-12-27）: 案 A3。`init` は `pm-roles.yaml` に標準の 8 ロールを書き、最初の人に 8 ロールをすべて割り当てる。indie の「少なくとも pm-roles には全てのロールを書いたほうがいい」という指摘を受け、最初の案（PO だけを割り当てる）をやめた
- 理由: `pm-roles.yaml` に無い役割を `owner` に使うと計画の生成がエラーで止まる。名簿の人が誰も持たない役割は、担当と決めた人の食い違いの警告の対象から外れる。1 人で始めるときは、実際に全部の責務をその人が担う
- 採らなかった案: 決まりの側で導入直後の空を認める案（名簿から担当が分からないまま残る）、`pm-roles.yaml` だけ 8 ロールにして人には PO だけを割り当てる案（担当者と照合の問題が残る）
- 入れる版: 0.23.0（`init` の動きが変わるため、`develop` で直す）
- 仕分け（2026-12-27、specdojo-orchestrator）: 優先度の案は medium（今は medium）。理由: 0.23.0 に入れる。init の動きが変わるため。案 A3 に indie が決めた

## 3. 影響範囲

| 観点         | 影響                                                  |
| ------------ | ----------------------------------------------------- |
| スコープ     | `config init`・`init` で新しく作る project            |
| スケジュール | 期限なし                                              |
| コスト       | 利用者が `pm-roles.yaml` を作り、名簿を直す必要がある |
| 品質         | 導入の直後の名簿が、配布している決まりに反する        |
| 関係者       | 新しく導入する利用者                                  |

## 4. 対応方針

| 項目     | 内容                                                                                      |
| -------- | ----------------------------------------------------------------------------------------- |
| 原因     | 最初の人の役割を聞かず、既定値も入れていない                                              |
| 対応策   | `pm-roles.yaml` に標準の 8 ロールを書き、最初の人に 8 ロールをすべて割り当てる（案 A3）   |
| 依存事項 | なし（案は indie が 2026-12-27 に決めた）。0.23.0 に入れるため、0.22.1 の公開の後に始める |
| 完了条件 | 下の一覧のとおり                                                                          |

- `config init` と `init` が、`pm-roles.yaml` を名簿と同じ場所に作り、設定に `roles_path` を書く。中身は標準の 8 ロール（`PO`・`PM`・`BA`・`ARC`・`DEV`・`QE`・`UX`・`OPS`）のコードと正式名称だけとし、任意の `project_note` は書かない。`_TODO_` を残さない。
- 最初の人の `roles` に、8 ロールがすべて入る。
- 作った 2 つのファイルが schema の検査を通り、`pm-members-rulebook`・`pm-roles-rulebook` の決まりと食い違わない。`pm-roles-rulebook` は組織定義との一致を求めるため、導入の直後で組織定義がまだ無いときの扱いを決め、理由を対応結果に書く。
- 「人と組織の定義標準」の小規模の採用パターンと最小構成例を、導入のときは 8 ロールを 1 人が兼務して始め、使わない役割は後で外してよい、という内容に合わせる。確定済みの文書は、変えた箇所と理由を対応結果に書く。
- 人が増えたときは、新しい人に担う役割だけを割り当て、最初の人から外すかはそのときに選ぶ、という案内がある。skill の変更が要るときは、案を対応結果と報告の `handoff` に書く。
- 対話の `init` の質問の数を増やさない。
- すでにある project の名簿と設定は書き換えない。すでに `pm-roles.yaml` があるときも上書きしない。
- quick start の、`roles` が空という説明と、後から `pm-roles.yaml` を作って BA を足す手順を直す。日本語と英語をそろえ、翻訳元のハッシュを更新する。
- 新しく作る場合、`pm-roles.yaml` がすでにある場合、すでに project がある場合をテストで確かめてある。
- 保護された設定・文書の `status`・`CHANGELOG.md` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
