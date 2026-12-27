---
specdojo:
  id: prj-0001:pjr-78kn-executor-product-npm-build-denied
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
  registered_at: "2026-12-27T14:02:26Z"
  commit_type: fix
  commit_scope: exec
---

# PJR-78KN executor がプロダクトの npm run build を許可されずに止まることがある

## 1. 課題内容

claude の executor が、プロダクトの worktree で npm run build を流そうとして許可されず、作業は終わっているのに incomplete と報告して run が waiting になった。原因を調べて直す

## 2. 入力

- 由来: prj-0002:PJR-TNN6 の WSL での確かめで見つけた（2026-12-27、specdojo 0.22.0、sonnet-executor）。利用者（indie）が起票を承認した
- 起きたこと: プロダクトのページを 1 枚直す todo で、完了条件に npm run typecheck と npm run build を書いた。親の検証は typecheck だけだった。executor は build が sandbox で承認されなかったとして incomplete と報告した
- 対処: オーケストレーターが worktree で build を確かめて再開し、親の検証に build を足した
- 原因の見込み（未確認）: 配布の .specdojo/claude/settings.edit.json の許可は Bash(npm run `*)` だけで、npm --prefix `<path>` run build や、cd と組み合わせたコマンドは一致しない。実際に拒まれたコマンドの文字列は、利用者の実行記録を見ていないため分からない
- 同じ利用者の前の run（Dev Container の中で土台を作る todo）は止まらなかった。そのとき build を流したかは確かめていない
- reporter の報告に「package.json に build の script が無い」という誤りもあった。script はあり、オーケストレーターが流して通した
- 仕分け（2026-12-27、specdojo-orchestrator）: 優先度の案は medium（今は medium）。理由: 0.22.1 に入れる。まず再現して原因を確かめる。agent の許可を広げる場合は indie に伺う

## 3. 影響範囲

| 観点         | 影響                                                             |
| ------------ | ---------------------------------------------------------------- |
| スコープ     | `repos` に登録したプロダクトで、検査を完了条件に書いた項目       |
| スケジュール | 期限なし                                                         |
| コスト       | 作業が終わっていても止まり、人が確かめて再開することになる       |
| 品質         | LP が案内する例（完了条件に `npm run build` を書く）でも起きうる |
| 関係者       | プロダクトのリポジトリをつないで使う利用者                       |

## 4. 対応方針

| 項目     | 内容                                                                                  |
| -------- | ------------------------------------------------------------------------------------- |
| 原因     | 未確認。許可の書き方と、executor が使うコマンドの形の食い違いを最初に調べる           |
| 対応策   | 調べた結果で選ぶ。許可を足す案、executor への案内を直す案、親の検証へ委ねる案を比べる |
| 依存事項 | 配布の許可の設定を広げるときは、安全の面の判断を indie に仰ぐ                         |
| 完了条件 | 下の一覧のとおり                                                                      |

- プロダクトのリポジトリをつないだ使い捨ての環境で、完了条件に `npm run build` を書いた項目を claude の executor で流し、拒まれるコマンドの形を確かめて、対応結果に書く。再現しないときは、試した条件を書く。
- 親の検証に `build` が無い設定でも、executor が build を確かめて完了できるか、流せなかったことが理由と直し方（親の検証に足す）と一緒に示される。
- 許可を足す場合は、任意のコマンドを流せる形に広げない。
- 上の動きを確かめるテストを足す。全件のテストと lint は親の検証で確かめる。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
