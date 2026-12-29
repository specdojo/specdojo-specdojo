---
specdojo:
  id: prj-0001:pjr-b229-pre-validation-test-code-scan
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: review
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-29T00:08:50Z"
  due_on: "2027-01-12"
  derived_from:
    - PJR-K34B
---

# PJR-B229 親検証の前に、変わったテストのコードの危険な処理を見つけて止める

## 1. 概要

agent が書いたテストを runner が広い権限で動かす前に、外部の通信やホーム・認証情報の読み取りを機械で調べる

## 2. 入力

- 今の順番は executor → 親検証（sandbox の外でテストを実行）→ reporter → 統合。統合の前に読んでも、テストは動いた後になる
- 防げないもの: executor が自分の作業中にテストを流す場合と、書き方を変えて検査を避ける場合。どちらも隔離しての実行の設計で扱う
- 入れる版は 0.23.0 を目指すが、誤検知の結果を見て決める

## 3. 完了条件

- 親検証がコードを実行する前に、run が加えた・変えたテストとテストから使う補助のコードだけを調べ、危険な処理を見つけたら実行せずに止まる
- 調べる種類は、外部への通信、ホームの下と認証情報の読み取り、外へ送れるコマンドの起動とする。行と理由を示して止まる
- 今の `cli:tests/` の全件に当てた誤検知の件数と種類を、対応結果に書いてある。普通の開発が止まる規則は入れない
- 人が確かめて通す方法があり、agent はその許可を自分で与えられない。通した記録が残る
- 止まる場合・通す場合・テストの無い変更のテストがある。ガイド（日英）に、防げないものと合わせて書いてある
- 対応結果に「CHANGELOG に書く事項」がある。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                                |
| --- | -------------------------------------- | ---- | ---- | --------------------------------------------------------------------------------------------------- |
| 1   | 今のテストで規則を試し、誤検知を数える | DEV  | done | 同じ正規表現を `grep -P` で当てて数えた。検査の本体を全件に流す確かめは人に残る（対応結果を参照）   |
| 2   | 検査を親検証の前に入れる               | DEV  | done | `cli:src/exec/test-code-scan.ts`・`cli:src/exec/test-code-scan-gate.ts`。テストは親の検証で確かめる |

## 5. 対応結果

### 5.1. 実施内容

- 検査の本体 `cli:src/exec/test-code-scan.ts` を足した。run が加えた・変えたファイルのうち、テスト（`*.test.*`・`*.spec.*`）、テストのディレクトリ（`tests/`・`test/`・`__tests__/`・`__mocks__/`・`e2e/`）の下のコード、テストの runner の設定（`vitest.*`・`jest.*`・`playwright.*`）だけを読む。`src/` などの製品のコードは読まない。
- 調べる種類は、外部への通信（`network`）、ホームの下と認証情報の読み取り（`home-or-credentials`）、外へ送れるコマンドの起動（`exfiltration-command`）の 3 つ。検出は `<パス>:<行> [<種類>/<規則>] <理由>: <行の文字列>` の形で示す。
- 関所 `cli:src/exec/test-code-scan-gate.ts` を、親検証の入口（`runConfiguredParentValidationBatch`）の先頭に入れた。承認の無い検出があると、YAML の表示のページの作り直しも親検証も 1 本も流さず、`test-code-scan` の失敗の検証を記録して止まる。executor の後・reporter の再開の前・`exec trial` の 3 つの経路が同じ入口を通る。
- 変更の一覧は evidence の記録を使う。記録が無い経路（`exec trial` など）は `git status` で得る。一覧を得られないときは、検査できないものとして止まる。
- 人が通す方法は、起動元の `.specdojo/exec-defaults.yaml` の `pipeline.test_code_scan.approvals` に `path`・`sha256`・`reason`・`approved_by` を書くこと。`.specdojo/` は agent の書き込みの保護の対象で、runner は agent の起動の前に読んだ設定を使うため、agent は自分で許可を与えられない。承認は `sha256` の内容だけに効く。通した run には、誰がどの理由で通したかが `test-code-scan` の合格の検証として evidence と result に残る。
- `pipeline.test_code_scan.enabled: false` で検査を止められる。既定は有効。
- テストは `cli:tests/src/exec/test-code-scan.test.ts`（規則ごとの検出、対象外の書き方、対象のファイルの選び方）と `cli:tests/src/exec/test-code-scan-gate.test.ts`（止まる場合、承認で通す場合、承認の後に変えた場合、テストの無い変更、プロダクトリポジトリ、一覧を得られない場合）。検査に当てる例は、テスト自身が検査で止まらないよう、コードではない `cli:tests/fixtures/test-code-scan/*.txt` に置いた。
- ガイド（日英）の `exec設定ガイド` の「親 runner が実行する設定と Git 状態の変更ガード」に、検査の対象・種類・通し方・防げないものを書いた。schema `exec-defaults.schema.yaml` に `pipeline.test_code_scan` を足した。

### 5.2. 今の cli:tests/ の全件に当てた誤検知

対象は `cli:tests/` の下のコード 718 ファイルと、最上位の vitest の設定 5 件。executor の許可では `node`・`npx tsx` を起動できないため、検査の本体は流さず、本体と同じ正規表現を `grep -P` で当てて数えた。

最終の規則での検出は 2 件で、どちらも誤検知である。

| 規則             | 件数 | 場所                                                                                           | 種類                                                     |
| ---------------- | ---- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `home-directory` | 2    | `cli:tests/src/shared/record-paths.test.ts:143`、`cli:tests/src/shared/local-state.test.ts:43` | `homedir()` を、読み書きせずパスの文字列の比較だけに使う |
| ほかの規則       | 0    | -                                                                                              | -                                                        |

この 2 件は、テストの規則が認めている使い方だが、ホームの下の読み取りの入口でもあり、形では見分けられない。該当のファイルを変えた run だけが止まり、承認で通せるため、規則に残した。

最初の案から、普通の開発が止まる次の規則を外した・絞った。件数は絞る前の検出（すべて誤検知）である。

| 絞る前の規則                                        | 件数   | 誤検知の種類                                                                        | 対応                                                     |
| --------------------------------------------------- | ------ | ----------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 認証情報のファイルの名前を含む行                    | 約 70  | 守りを確かめるテストが、`.npmrc`・`.env`・`secrets/` をデータや書き込み先として書く | 読み取りの呼び出しと同じ行にあるときだけに絞った（0 件） |
| コマンドの名前の文字列（`"gh"`・`"curl ..."` など） | 約 110 | 許可の設定・模擬の呼び出しの照合・scaffold の出力の確かめ                           | 起動の呼び出しの先頭の文字列だけに絞った（0 件）         |
| `Object.entries(process.env)`                       | 4      | 子プロセスの環境を作るための絞り込み                                                | 外した                                                   |
| 名前に `TOKEN` などを含む環境変数                   | 1      | `SPECDOJO_GIT_LOCK_TOKENS`（別の語）                                                | `_` 区切りの語の単位の照合にした（0 件）                 |
| `delete process.env.HOME`                           | 3      | 読み取りではない                                                                    | 削除と代入を対象外にした（0 件）                         |
| `"~/` で始まる文字列                                | 1      | パスの変換のテストのデータ                                                          | 外した（Node は `~` を展開しない）                       |
| `fetch (` と空白を挟む形                            | 1      | `describe` の題の文                                                                 | `fetch(` だけにした（0 件）                              |
| `"http-push"` を含む `push` と URL                  | 1      | Git の補助コマンドの名前                                                            | 引用符で囲んだ `push` だけにした（0 件）                 |

### 5.3. 防げないもの

- executor が自分の作業中に、sandbox の中でテストを流す場合。
- 文字列の連結・別名・別の行への分割など、書き方を変えて検査を避ける場合。
- テストが呼ぶ `src/` などの製品のコードや、変えていない補助のコードを通した処理。
- 一時ディレクトリの bare repository への `git push` と見分けられない、Git の remote への送信。

どれも隔離しての実行の設計（PJR-MTKX）で扱う。

### 5.4. CHANGELOG に書く事項

- Added: 親検証の前に、run が加えた・変えたテストの側のコード（テスト、テストのディレクトリの下のコード、テストの runner の設定）を検査する。外部への通信、ホームの下と認証情報の読み取り、外へ送れるコマンドの起動を見つけると、親検証を実行せずに止まり、行と理由を `test-code-scan` の検証として記録する。
- Added: `exec-defaults.yaml` の `pipeline.test_code_scan`。`approvals` に人が `path`・`sha256`・`reason`・`approved_by` を書くと、その内容のファイルだけを通し、通した記録を残す。`enabled: false` で検査を止められる。
- Changed: 既定で検査が有効になる。テストが外部への通信などを行うリポジトリでは、更新の後に、該当のテストを変えた run が止まる。承認を足すか、`enabled: false` にする。

### 5.5. 残課題

- 人に残る確かめ: 検査の本体を `cli:tests/` の全件に流した件数。executor は `node`・`npx tsx` を起動できず、`grep -P` での計測に留めた。本体は行頭のコメントと `/* */` の中を読み飛ばすため、件数は `grep -P` の値以下になる見込みである。次のアクションは、人か orchestrator が全件に流して 2 件と一致するかを確かめること。
- _ASSUMPTION_: 入れる版は 0.23.0 とした。誤検知は 2 件（718 ファイル中 2 ファイル）で、該当のファイルを変えたときだけ止まるためである。判断は利用者に残る。
- `nfr-security-safety` の例外 `nfr-sec-ex-001` は、この検査を代替統制の「予定」に挙げている。承認済みの例外の文のため変えていない。入れる版が決まったら「今」へ移す。
- `approved_by` が名簿の人であることは確かめていない。agent が書けないことは、`.specdojo/` の保護に頼る。
- 全件のテストと lint は、親の検証で確かめる。

## 6. 関連ドキュメント

- [[specdojo:exec-config-guide|exec設定ガイド]]: 検査の対象・種類・通し方・防げないもの
- [[nfr-security-safety|SpecDojo 機密性・安全性要件]]: 例外 `nfr-sec-ex-001` の代替統制
- [[prj-0001:pjr-k34b-agent-guard-responsibility-and-criteria|PJR-K34B]]: 派生元
- [[prj-0001:pjr-jgp0-test-code-security-rules|PJR-JGP0]]: テストの書き方の規則
- [[prj-0001:pjr-mtkx-isolated-test-execution-design|PJR-MTKX]]: 隔離しての実行の設計
