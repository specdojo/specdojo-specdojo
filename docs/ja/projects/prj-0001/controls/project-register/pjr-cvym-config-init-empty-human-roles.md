---
specdojo:
  id: prj-0001:pjr-cvym-config-init-empty-human-roles
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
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

## 3. 影響範囲

| 観点         | 影響                                                  |
| ------------ | ----------------------------------------------------- |
| スコープ     | `config init`・`init` で新しく作る project            |
| スケジュール | 期限なし                                              |
| コスト       | 利用者が `pm-roles.yaml` を作り、名簿を直す必要がある |
| 品質         | 導入の直後の名簿が、配布している決まりに反する        |
| 関係者       | 新しく導入する利用者                                  |

## 4. 対応方針

| 項目     | 内容                                                                                              |
| -------- | ------------------------------------------------------------------------------------------------- |
| 原因     | 最初の人の役割を聞かず、既定値も入れていない                                                      |
| 対応策   | 最初の人に役割を入れて `pm-roles.yaml` も作る案と、決まりの側で導入直後の空を認める案を比べて選ぶ |
| 依存事項 | どちらの案にするかは、着手の前に indie が決める                                                   |
| 完了条件 | 下の一覧のとおり                                                                                  |

- `config init` と `init` が作る名簿と、`pm-members-rulebook`・`pm-roles-rulebook` の決まりが食い違わない。
- 対話の `init` の質問の数を増やさない。増やす必要があるときは、理由を対応結果に書いて判断を仰ぐ。
- すでにある project の名簿は書き換えない。
- quick start など、最初の名簿を説明している文書を、日本語と英語で合わせる。
- 上の動きを確かめるテストを足す。全件のテストと lint は親の検証で確かめる。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
