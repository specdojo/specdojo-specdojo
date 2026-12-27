---
specdojo:
  id: prj-0001:pjr-78kn-executor-product-npm-build-denied
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T14:02:26Z"
  completed_at: "2026-12-27T16:36:03Z"
  conclusion: プロダクトの script を、許可に一致する書き方で流すよう agent に案内し、その書き方を検証の照合が読むようにした。許可は広げていない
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
- 再現（オーケストレーター、2026-12-27、specdojo 0.22.0、使い捨てのリポジトリ、配布のままの `settings.edit.json`）: 書き方によって許可が分かれた
  - 通った: `npm run build --prefix ../site`、`npm run --prefix ../site build`、`cd <絶対パス> && npm run build`
  - 拒まれた: `npm --prefix ../site run build`（絶対パスでも同じ）、`npm -C ../site run build`、`(cd ../site && npm run build)`、`$SPECDOJO_REPO_SITE` を含む形（`cd` でも `--prefix` でも）
- 同じ環境で、完了条件に `npm run build` を書いた項目を sonnet-executor で流すと、`cd ../site && npm run build` を選び、止まらずに終わった。止まるかどうかは、executor が選ぶ書き方による
- 原因: 許可は `npm run` で始まるコマンドに一致する。exec の設定ガイドは、プロダクトの検証の例として、拒まれる方の `npm --prefix <repo> run <script>` を挙げている。環境変数を含むコマンドは、claude が実行の前に確かめられないとして拒む
- 方針: 許可は広げない。通る書き方を agent に案内する

## 3. 影響範囲

| 観点         | 影響                                                             |
| ------------ | ---------------------------------------------------------------- |
| スコープ     | `repos` に登録したプロダクトで、検査を完了条件に書いた項目       |
| スケジュール | 期限なし                                                         |
| コスト       | 作業が終わっていても止まり、人が確かめて再開することになる       |
| 品質         | LP が案内する例（完了条件に `npm run build` を書く）でも起きうる |
| 関係者       | プロダクトのリポジトリをつないで使う利用者                       |

## 4. 対応方針

| 項目     | 内容                                                                                                     |
| -------- | -------------------------------------------------------------------------------------------------------- |
| 原因     | 許可に一致しない書き方を executor が選ぶと拒まれる。ガイドの例も拒まれる書き方になっている               |
| 対応策   | agent への案内とガイドを、許可に一致する書き方（`npm run <script> --prefix <実際のパス>`）にそろえる     |
| 依存事項 | なし。許可の設定は変えない。試した結果、許可を足さないと直らないと分かったときは、理由を書いて判断を仰ぐ |
| 完了条件 | 下の一覧のとおり                                                                                         |

- agent に渡すプロダクトの案内（`cli:src/exec/task-repos.ts`）に、プロダクトの script は `npm run <script> --prefix <実際のパス>` で流すこと、環境変数や丸括弧で囲む形は許可されないことがあることが、実際のパスの例つきで書いてある。claude のほかの provider でも支障のない書き方にする。
- 流せなかったときは、試したコマンドと拒まれた理由を報告に書き、親の検証にその script を足す直し方を示すよう、案内してある。
- 案内した書き方が、検証結果の照合（コマンドからリポジトリを見分ける処理）で、そのリポジトリの検証として読まれることをテストで確かめてある。
- exec の設定ガイドなど、`npm --prefix <repo> run` を例に挙げている文書を、日本語と英語で直し、翻訳元のハッシュを更新する。人が打つ手順の例は変えなくてよい。
- `settings.edit.json` などの許可の設定は変えない。
- reporter が「package.json に build の script が無い」と誤って報告した点は、照合の処理から原因を調べ、分かったことを対応結果に書く。直しが大きいときは、起票の案を書く。
- 実際の agent での再現はオーケストレーターが済ませた。直した後の再確認も、統合の後にオーケストレーターが行う。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 5. 対応結果

許可の設定は変えず、通る書き方を案内し、その書き方を照合が読めるようにした。

- `cli:src/exec/task-repos.ts`: プロダクトの案内に、`npm run <script> --prefix <実際のパス>` の例、拒まれることがある形、流せなかったときの報告（試したコマンド・理由・親の検証への追加の提案）を足した。空白などを含むパスは例を引用符で囲む。
- `cli:src/exec/reporter-validation-applicability.ts`: 照合はこれまで `--prefix` の値をリポジトリ名か設定の `path` としか比べず、task worktree の絶対パスを指すコマンドをプロジェクトのコマンドと読んでいた。task worktree の絶対パス、`../<repo>`、引用符つきの値を読むようにした。
- exec の設定ガイドと exec 結果の判定・再開ガイド（日本語・英語）を直し、翻訳元のハッシュを更新した。
- 確認: `reporter.test.ts` と `task-repos.test.ts` の 191 件が成功した。実際の agent での再確認は、統合の後にオーケストレーターが行う。

reporter が「`package.json` に build の script が無い」と報告した原因は、照合の処理から次のように推定する（利用者の実行記録は未確認）。リポジトリを見分けられないコマンドはプロジェクトリポジトリの `package.json` で判定するため、そこに `build` が無いと、runner が `not_run` の検証を「script がない」と確定して reporter に渡す。

残る点（起票の案）: 「executor の検証の照合が、対象を示さないプロダクトのコマンドをプロジェクトのコマンドと読む」。裸の `npm run build` は上の誤りがそのまま起き、`--prefix "$SPECDOJO_REPO_<NAME>"` は環境変数の照合まで進まない。前者はコマンドだけでは対象が決まらず、判定の方針を決める必要がある。

### 5.1. CHANGELOG に書く事項

- 区分: 修正
- 文案: プロダクトリポジトリの script を流すとき、executor が agent の権限で拒まれる書き方を選んで止まることがあったため、通る書き方（`npm run <script> --prefix <path>`）を案内するようにしました。この書き方で task worktree のパスを指した検証を、そのプロダクトの検証として判定します。

## 6. 関連ドキュメント

- [[specdojo:exec-config-guide|exec 設定ガイド]]
- [[specdojo:exec-outcome-guide|exec 結果の判定・再開ガイド]]
