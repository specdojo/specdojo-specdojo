---
specdojo:
  id: prj-0001:pjr-5ye6-new-commands-review-0230
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T05:08:53Z"
  due_on: "2026-12-29"
  completed_at: "2026-12-28T05:57:05Z"
  conclusion: 0.23.0 の新しいコマンドを点検した。公開の前に直すのは、英語の型を確定できないことと、一括の更新の行番号のキーの読まれ方で、別の項目で直す。
---

# PJR-5YE6 0.23.0 に入れた新しいコマンドを、Fable で使う目と壊す目から確かめる

## 1. 概要

公開した後では変えにくい名前・引数・終了コードと、途中の失敗で記録が壊れる場合を、0.23.0 の公開の前に見つける。

## 2. 入力

- PJR-65DF・PJR-J54E・PJR-453M・PJR-1QEZ・PJR-3CQY・PJR-1QP2 で作った。specdojo-cli のブランチ feature/next-0230 にある

## 3. 完了条件

- 次の新しい機能を、使う人の目と、壊れたときの目で確かめてある。`register add --read-only`、`kata confirm`、`register show`、`register update` の一括の更新と `register close --complete-work`、`guarded-push --wait-checks` と `wait-checks`、状態だけの変更で採点し直さない判定
- 途中の失敗・並行の実行・登録簿の専用ブランチの有無・日本語と英語の設定で、記録が壊れたり、失敗を成功と報告したりする場合が無いかを確かめてある
- 名前・引数・終了コードが、今あるコマンドとそろっているかを確かめてある。公開した後では変えにくいものを、先に挙げてある
- 0.23.0 の公開の前に直すものの一覧が、対応結果の最初にある
- 指摘は、該当の箇所を読み直すか、使い捨てのリポジトリで再現して、正しいことを確かめてある。確かめられなかったものは、その旨を分けて書く
- 指摘ごとに、場所（ファイルと行）・起きること・重さ（公開の前に直す／次の版で直す／直さなくてよい）・直し方の案がある。言い回しや好みの指摘は載せない
- 問題が無かった観点も、何を確かめて無いと判断したかを 1 行ずつ書いてある
- 調べるだけで、個票のほかのファイルは変えない。試すときは、OS の一時の置き場に作ったリポジトリだけを使う
- 個票に場所を書くときは、製品のファイルを「specdojo-cli の `src/` の下の何」のように文で書き、`cli:` で始まる書き方を使わない
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ                                               |
| --- | ------------------------------ | ---- | ---- | -------------------------------------------------- |
| 1   | 対象と、守るべき決まりを読む   | DEV  | done | 実装と文書を読んだ                                 |
| 2   | 観点ごとに確かめ、再現する     | DEV  | open | 読み直しで確かめた。再現は node を実行できず未実施 |
| 3   | 判定と直すことを対応結果に書く | DEV  | done | 対応結果に書いた                                   |

## 5. 対応結果

### 5.1. 0.23.0 の公開の前に直すもの

1 件ある。ほかの指摘は、次の版で直すか、直さなくてよい。失敗を成功と報告する場合と、記帳で個票や event が壊れる場合は、読んだ範囲では見つからなかった。

- F1: `register add --read-only` と `register update --read-only` が、`--target-path`・`--target-rulebook`・`--source` との併用を拒否しない。コマンドリファレンスは拒否すると書いている。

### 5.2. 確かめ方と、確かめられなかったこと

指摘はすべて、該当の箇所を読み直して確かめた。使い捨てのリポジトリでの再現は 1 件もできていない。executor の環境で `node` の起動が許可されず、specdojo-cli のブランチの CLI を動かせなかったためである。specdojo-cli の作業ツリーでの `git` も許可されなかったため、ブランチの差分ではなく、今のファイルを読んだ。行番号は、この run の specdojo-cli の作業ツリーのものである。

次のことは、読むだけでは決められなかった。公開の前に、人かオーケストレーターが手元で動かして確かめる。

- U1: `--batch` の YAML で、`work_rows` の `no` を引用符なしで書いたときの読まれ方。リファレンスは引用符で囲むよう書いているが、読み込みに使う js-yaml の互換の schema が `no` を真偽値にするかは、動かさないと分からない。
- U2: 別のリポジトリの project への `register update --batch`。単体の更新は相手の CLI に委ねる（specdojo-cli の `src/register/update-command.ts` の 752〜758 行）が、`--batch` の経路（同 738〜747 行）はこの委ねを通らない。拒否されるのか、手元で書こうとするのかを確かめていない。
- U3: 調べるだけの項目の、作業ツリーでの変更の検査の基準。検査は親のリポジトリの `HEAD` と作業ツリーの `HEAD` を比べる（specdojo-cli の `src/exec/run/read-only-item.ts` の 151〜163 行）。作業ツリーを親の `HEAD` と違う開始点から切った run（`src/exec/worktree.ts` の 591 行の `startPoint`）で、開始点の側の commit を「項目が変えたファイル」と数えて止まらないかを確かめていない。止まる向きの誤りで、成功の誤報にはならない。
- U4: `kata_locale` が `en` の project と、英語だけで書いた自前の型での `kata confirm`。正本を `docs/ja/specdojo` から先に探す（`src/kata/confirm.ts` の 209〜226 行）ことは読んだが、英語の置き場の型が見つかるかは動かしていない。
- U5: `wait-checks` の、実際の GitHub に対する動き。`gh` の認証と通信が要るため、executor からは確かめられない。F2 の時間切れも、読んだ結果だけである。
- U6: 並行の実行の実際の動き。F9 と、記帳のロックの有無は読んだ結果である。

### 5.3. 指摘

場所は、specdojo-cli の `src/` の下のファイルと行で書く。

#### 5.3.1. 公開の前に直す

- F1: 調べるだけの宣言と、変える対象の指定の併用を拒否しない。
  - 場所: `register/approach.ts` の 295〜308 行（`assertReadOnlyWithoutTargets`）。呼び出しは `register/create-commands.ts` の 305〜307 行、`register/update-command.ts` の 522〜528 行、`exec/register.ts` の 186 行。
  - 起きること: 検査が見るのは `approach` と `targets` だけである。`--read-only --target-path <path>` や `--read-only --source <ref>` の起票が通る。`update` は、`--read-only`・`--approach`・`--target` のどれかを指定したときだけ検査するため、調べるだけの項目に後から `--target-path` を足す更新も通る。specdojo-cli の `docs/ja/specdojo/references/command-reference-register.md` の 140 行は、`--target-path`・`--target-rulebook`・`--source` も一緒に使えず、記帳の前に拒否すると書いている。`CHANGELOG.md` の 12 行は `--approach`・`--target` だけを挙げていて、2 つの文書も合っていない。
  - 重さ: 公開の前に直す。`register` は stable で、公開した後に拒否を足すと、通っていた指定が通らなくなる。
  - 直し方の案: 検査に `targetPath`・`targetRulebook`・`sources` を足し、`update` ではこれらを指定したときも検査する。併用を許すと決めるなら、リファレンスの文を実装に合わせる。

#### 5.3.2. 次の版で直す

- F2: `wait-checks` が、`gh` の 1 回の呼び出しの時間切れで、待機の全体を終了コード 2 で終える。
  - 場所: `git/github-checks.ts` の 143〜163 行（呼び出しごとの上限と `ETIMEDOUT` の扱い）、326〜348 行と 352〜358 行（失敗ログの取得で、終了コード 2 の誤りを投げ直す）。
  - 起きること: 呼び出しの上限は 30 秒と残り時間の短い方で、超えると全体の上限（既定 1800 秒）に達していなくても終了コード 2 で終わる。検査の失敗を表示した後の失敗ログの取得でも同じで、失敗が決まっているのに「時間切れ。再実行する」の番号を返す。番号で分ける呼び出し側は、同じ失敗に再実行を繰り返す。成功の誤報にはならない。
  - 直し方の案: 失敗ログの取得の時間切れは、取得できなかった扱いにして待機を続ける。全体の上限に達したときだけ 2 を返す。
- F3: 終了コード 1 が、検査の失敗と、通信・応答の形式・対応しない push URL の異常を兼ねる。
  - 場所: `git/github-checks.ts` の 60〜63 行、179〜184 行、371 行、398 行。`guarded-push --wait-checks` は `git/guarded-push.ts` の 453〜474 行と `commands/guarded-push.ts` の 37〜44 行。
  - 起きること: 「検査が落ちた」と「検査を聞けなかった」を番号で分けられない。`guarded-push --wait-checks` では、push の失敗（Git の終了コードと、範囲の検査の誤りの 1）とも重なり、送れたかどうかは `Push succeeded:` の行を読まないと分からない。リファレンスの表はこの兼用を書いているので、文書との食い違いは無い。
  - 直し方の案: 検査の失敗に専用の番号を割り当てる。experimental のうちに決める。
- F4: `kata confirm` が、型のファイルを書いた後、記録を書く前に落ちると、記録の無い `ready` が残る。
  - 場所: `kata/confirm.ts` の 421〜435 行（`writeAll`。ファイルを書いてから記録を書く）、481〜482 行、509 行。
  - 起きること: 例外は書いたファイルを戻すが、プロセスが止められた場合は戻らない。やり直すと、どのファイルも `already ready` で飛ばし、`Nothing to confirm.` と終了コード 0 で終わるため、記録を作る手段が無い。型の変更は commit の前なので、Git で戻せばやり直せる。
  - 直し方の案: 記録を先に書き、ファイルの書き込みに失敗したら記録を消す。または、`ready` のファイルに確定の記録が無いことを警告する。
- F5: `kata confirm` の引数や設定の誤りが、標準出力に出る。
  - 場所: `kata/command.ts` の 617〜620 行と 779〜781 行。`register` は標準エラーに出す（`register/register.ts` の 238〜244 行）。
  - 起きること: `--by` が名簿の人でない、`--ref` が登録簿に無い、などの誤りの文が、確定の結果と同じ標準出力に混ざる。終了コードは 1 である。`kata` のほかのコマンドも同じ関数を使う。
  - 直し方の案: `kata` の全部のコマンドで、誤りを標準エラーに出す。
- F6: `guarded-push` が、`--wait-checks` の無い `--checks-timeout` などを黙って無視する。
  - 場所: `git/guarded-push.ts` の 448 行。
  - 起きること: 時間の指定の検査は `--wait-checks` があるときだけで、無ければ値が不正でも何も言わずに push する。待つつもりで `--wait-checks` を付け忘れても気づけない。
  - 直し方の案: `--checks-*` を `--wait-checks` なしで指定したら拒否する。
- F7: 時間の指定の書き方が、今あるコマンドと違う。
  - 場所: `commands/guarded-push.ts` の 13〜15 行（`--checks-timeout <seconds>` など、単位なしの整数秒）。`exec/watch-command.ts` の 126〜127 行と `commands/orchestrator.ts` の 61 行・69 行は `--timeout <duration>`・`--interval <duration>`。
  - 起きること: 同じ CLI で、待つ時間を `<duration>` で書くコマンドと整数秒で書くコマンドが並ぶ。`30m` のような値は拒否されるので、読み違えて動くことは無い。
  - 直し方の案: `<duration>` の書き方も受け付ける。
- F8: `--batch` の `work_rows` の行番号のキーが `no` である。
  - 場所: `register/batch.ts` の 61〜72 行。リファレンスの 305 行が、引用符で囲むよう書いている。
  - 起きること: YAML で真偽値と読まれることのある語をキーの名前にしたため、書き方の注意が要る。実際の読まれ方は U1 のとおり確かめていない。
  - 直し方の案: `row` のような別名を足し、リファレンスの例を別名に替える。

#### 5.3.3. 直さなくてよい

- F9: `kata confirm` を同じ型に並行で流すと、同じファイルの記録が 2 件できる。`kata/confirm.ts` の 437〜544 行にロックが無い。どちらも同じ内容を書くためファイルは壊れず、記録の名前も重ならない（`shared/record-names.ts` の 79〜103 行）。人が承認して流すコマンドで、並行に流す場面が無い。
- F10: 採点の途中の状態は、中身のハッシュを厳密に比べる（`grade/pipeline-state.ts` の 143 行と 237 行）。採点の途中で状態だけを変えると、その文書の採点は最初からになる。終わった採点の再利用には関わらない。
- F11: `register update --work-status` は、どんな語でも書ける（`register/ticket-edit.ts` の 25〜32 行と 74〜90 行）。`Done` のような書き間違いは、close の検査（`register/work-table.ts` の 91〜95 行）が理由のない未完了の行として止める。

### 5.4. 公開した後では変えにくいもの

stable のコマンドに足したものは、公開すると名前と意味を変えにくい。

- `kata confirm <kata...> --by <name> --ref <id>` の名前と引数、終了コード（止まる理由があれば 1）、記録 `execution/kata/confirmations/<UTC>-<乱数>.json` の `version: 1` の項目名（`confirmed_by`・`previous_content_hash` など）。
- 個票の `read_only: true` と、`--read-only`・`--no-read-only`。F1 の併用の範囲も含む。
- `register update --batch` のキー `appends`・`work_rows`・`work_adds`・`read_only` と、`work_rows` の `no`（F8）。
- `register close --complete-work`。

experimental のコマンドに足したものは変えられるが、呼び出し側が番号や形に頼り始める前に決めたい。

- `wait-checks` と `guarded-push --wait-checks` の終了コード 0〜6 の割り当て（F2・F3）、標準エラーの `checks: <理由>` の語、`--checks-*` の単位（F7）。
- `register show --json` の項目名と、終了コード 2（読めないリポジトリがある）。

### 5.5. 問題が無かった観点

- `kata confirm` の全部か無しか: 止まる理由が 1 つでもあれば書く前に戻り（`kata/confirm.ts` の 509 行）、書き込みの途中の例外は書いたファイルを戻す（421〜435 行）。
- `kata confirm` が状態の欄だけを変えること: 書き換えた後に解析し直し、状態のほかが同じことを確かめている（137〜175 行）。雛形の `frontmatter_template` の状態は、字下げで区別している。
- `kata confirm` の agent からの拒否と、確定する人の検査: 関数の入口で拒否し（441〜444 行）、`--by` は名簿の人だけを通す（243〜254 行）。
- `kata confirm` の訳のハッシュの付け替え: 一致していた訳だけを替え、一覧のファイルでは、その文書の元のハッシュの値を探して替える（392〜419 行）。値は文書ごとに違うため、ほかの文書の行を替えない。
- 登録簿の専用ブランチの有無: `kata confirm` の `--ref` は専用ブランチと統合ブランチを読み、無ければ作業ツリーを読む（257〜279 行）。`register show` は、専用ブランチが無ければ警告して作業ツリーを読む（`register/show.ts` の 195〜210 行）。
- `register show` が読むだけであること: 流す Git は `log`・`diff-tree`・`for-each-ref`・`merge-base`・`rev-parse` などの読み取りだけで、差分では外部のコマンドを起動しない（`register/show.ts` の 395〜403 行）。
- `register show` の終了コード: 読めないリポジトリがあれば 2、無い ID や章は 1 で、`register log` と同じ割り当てである（`register/show-command.ts` の 95〜97 行と 117〜123 行）。
- `register show` の付け替え前の ID: 今は別の項目が使う ID を除いている（`register/show.ts` の 472〜478 行）。
- `register update --batch` の検査: 知らないキーと同じ ID の重なりを書く前に拒否し（`register/batch.ts` の 85〜90 行、`register/command-options.ts` の 81〜89 行）、`--commit` では 1 件でも落ちれば全部を戻す（`register/register.ts` の 652〜678 行）。`--commit` なしでは、最初の項目を書く前に全項目を dry-run で検査する（`register/command-options.ts` の 112〜125 行）。
- `register close --complete-work`: 表を完了にした中身で close の検査を通してから、表の変更と状態の遷移を同じ event に書く（`register/transition-commands.ts` の 106〜117 行と 160〜169 行）。壊れた表と重なった No は書く前に拒否する（`register/ticket-edit.ts` の 127〜157 行）。
- 日本語と英語の個票: 表の列と章を、両方の言語の名前で探す（`register/ticket-headings.ts` の 92〜99 行、`register/show.ts` の 213〜234 行）。
- 出力の言語: 新しいコマンドの出力は英語だけで、今ある `register` の誤りの文と同じである。`output_locale` で変わるのは、表の章の名前などの一部で、新しい食い違いは無い。
- 状態だけの変更で採点し直さない判定: 文書自身の状態の語を 1 つ替えた中身のハッシュが記録と一致し、解析した結果も状態だけが違うときに限って同じとみなす（`shared/grade-result.ts` の 223〜265 行）。注釈・雛形・項目の中の同じ語では一致しない。対象の選び方・計画・結果の読み込み・review の前の鮮度・ダッシュボードが、同じ関数を使う（`grade/target-discovery.ts` の 290 行と 355 行、`grade/plan.ts` の 560 行、`grade/result.ts` の 280 行、`review/grade.ts` の 89 行、`dashboard/dashboard.ts` の 263 行）。
- 根拠の文書の状態だけの変更: rulebook・書き方の標準・依存先のファイルも同じ判定を通す（`grade/targets.ts` の 956〜1003 行）。ディレクトリや一覧の項目のハッシュは厳密なままである。
- `wait-checks` が成功を誤って返さないこと: 検査が 0 件では成功にせず、終わった検査に結論が無ければ異常にし、応答の SHA が違えば止め、ページが欠ければ止める（`git/github-checks.ts` の 107〜113 行、215〜219 行、236〜254 行、366 行）。遅れて登録される検査を見逃しうることは、リファレンスに書いてある。
- `wait-checks` の表示: 子プロセスの標準エラーと引数を出さず、表示の前に認証の値を伏せる（98〜105 行、116〜124 行、156 行）。
- `guarded-push --wait-checks` のロック: 送信のロックを放してから待ち、push が失敗したら待機を始めない（`git/guarded-push.ts` の 453〜474 行）。
- 調べるだけの項目の run: 変えてよいのは個票・event・登録簿の一覧・生成物・この項目の run の記録だけで（`exec/run/read-only-item.ts` の 51〜71 行）、executor の後と統合の直前の 2 回確かめる（`exec/run/register-finalize.ts` の 305〜325 行）。

### 5.6. 残課題

- F1 を 0.23.0 の公開の前に直す。
- U1〜U6 を、手元で動かして確かめる。
- この run で、再現用のスクリプト `tmp/pjr-5ye6/setup.mjs` をプロジェクトの作業ツリーに作った。実行も削除も許可されず、残っている。`tmp/` は commit の対象外である。

### オーケストレーターの確認

2026-12-28 に、`feature/next-0230` の組み立て済みの CLI を使い捨てのリポジトリで動かした。

- F1 は起きなかった。`--target-path`・`--source` の併用は、起票でも更新でも、別の検査が記帳の前に拒否した。公開の前に直すものから外す。
- U1 は起きた。`no:` を引用符なしで書くと、必須の `no` が無いとして拒否される。
- U2 は問題なし。別のリポジトリの project への一括の更新は、単体と同じ文で拒否された。
- U3 は、run の統合先の記録を比べる基準に使うため当たらない（読んで確かめた）。
- U4 は起きた。`kata_locale` が `en` のリポジトリでは、英語の置き場の型を確定できない。
- U5 は PJR-3CQY の確かめで、実物の成功と失敗の commit に対して流した。

直すものは、別の項目にまとめて起票した。

## 6. 関連ドキュメント

- 対象を作った項目: PJR-65DF・PJR-J54E・PJR-453M・PJR-1QEZ・PJR-3CQY・PJR-1QP2
- specdojo-cli の `docs/ja/specdojo/references/command-reference-register.md`（`register add`・`update`・`close`・`show`）
- specdojo-cli の `docs/ja/specdojo/references/command-reference-orchestrator.md`（`guarded-push`・`wait-checks`）
- specdojo-cli の `docs/ja/specdojo/references/command-reference-setup.md`（`kata confirm`）
- specdojo-cli の `docs/ja/specdojo/references/command-reference-grade.md`（状態だけの変更の扱い）
