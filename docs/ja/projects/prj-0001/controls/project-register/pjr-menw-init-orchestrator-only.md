---
specdojo:
  id: prj-0001:pjr-menw-init-orchestrator-only
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-18T13:00:37Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-19T01:25:53Z"
  conclusion: 対話の init は、オーケストレーターの provider とニックネームの 2 問だけを聞き、project を作らない。ニックネームは手元の設定に保存し、名簿がまだ無い間は名簿と照らさない。最初の project を作るときに、そのニックネームで名簿の最初の人を登録する。
  derived_from:
    - PJR-5XXE
  depends_on:
    - PJR-EVNR
    - PJR-EW25
---

# PJR-MENW init を、オーケストレーターの設定だけを聞く形にする

## 1. 概要

対話の init で聞くことをオーケストレーターの provider とニックネームに絞り、残りは起動後に会話で決める形にする。今のオプションによる一括の設定は残す。範囲は decision に従う。

## 2. 入力

- 版の計画（indie、2026-12-18）: 0.19.0 に含める。期限は 12/24。

## 3. 完了条件

- PJR-EVNR の決定（3-A）に従い、対話の `specdojo init` で聞くことを、オーケストレーターの provider と人のニックネームの 2 つだけにする。
- 対話の `init` は project を作らない。`.specdojo/specdojo.config.json` は `projects` を空にして作り、ニックネームは PJR-EW25 で足した手元の設定の `user.nickname` に書く（名簿はまだ無いため、この時だけ名簿との照合を省く）。provider の雛形（オーケストレーターの本文・skill）を配る。最後に、オーケストレーターの起動のコマンドと、起動すると `orchestrator brief` の段階 0 から設定を進めることを示す。
- 今のオプション（`--yes`・`--project`・`--name`・`--provider`・`--exec`・`--catalog`・`--devcontainer`・`--lefthook` など）による一括の設定は残す。`--project` か `--yes` を付けたときは、今までどおり project・登録簿・名簿を作る。既存の利用者が同じオプションで流したときの生成物は変えない（既存のテストを通す）。
- オーケストレーターが段階 0 で project を作るのに使うコマンドが無ければ足す（例: `config init --project <id> --name <name> --nickname <nickname>`。今あるコマンドで足りるならそれを使い、対応結果に書く）。人の名簿への登録は、手元の設定の `user.nickname` を使う。
- クイックスタートガイドとコマンドリファレンスの `init` の説明を、2 問の対話と、起動後にオーケストレーターが設定を進める流れに直す。
- 対話の 2 問の単体テストと、空のディレクトリでの `init`（対話・`--yes`・`--project` の 3 通り）の結合テストを足す。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。保護された設定は変えない。型検査・テスト・lint は親の検証で通す。

- 2 回目の実行（2026-12-19、オーケストレーターの確かめで見つけた点）:
  - 対話の `init`（2 問）の直後は、手元の設定に `user.nickname` があっても、名簿がまだ無いため `orchestrator brief` が `missing-nickname` を示す。名簿（`members_path`）がまだ無い間（段階 0、または名簿のファイルが無いとき）は、`user.nickname` を名簿と照らさずにそのまま受け取り、`missing-nickname` を示さない。名簿があるときは今までどおり照らす（PJR-EW25 の 2 回目の決まり）。
  - 段階 0 で project を作るときに、手元の設定の `user.nickname` で人の名簿に最初の人を登録することを確かめる（`config init --project` が既に行うならそのことを対応結果に書く）。
  - 上の 2 点の単体テストを足す。

## 4. 作業内容

| No  | 作業                                               | 担当   | 状態 | メモ                                                                                          |
| --- | -------------------------------------------------- | ------ | ---- | --------------------------------------------------------------------------------------------- |
| 1   | 対話の init を provider・ニックネームの 2 問に絞る | DEV    | done | project を作らず、共有設定と手元のニックネーム、provider の本文・skill を配置                 |
| 2   | 段階 0 から project を作る入口を整える             | DEV    | done | `config init --project <id> --name <name>` と、保存済みニックネームによる人の名簿・登録簿作成 |
| 3   | 単体テスト・空ディレクトリの結合テストを追加する   | DEV    | done | 2 問と再入力、対話・`--yes`・`--project`、段階 0→1、dry-run を収録                            |
| 4   | ガイド・リファレンス・関連仕様を更新する           | DEV    | done | 起動後に設定する流れと一括設定の使い方を記載                                                  |
| 5   | 型検査・テスト・lint を通す                        | runner | open | 親の検証に指定済み。executor での重複実行は禁止されているため runner が実行                   |
| 6   | 名簿がまだ無い間のニックネームの照合を省く         | DEV    | done | 設定の読み込みと `brief` で名簿ファイルの有無を確認。名簿が存在すれば従来どおり照合する       |
| 7   | 名簿が無いケースと最初の人の登録の単体テストを足す | DEV    | done | 設定なし・project なし・名簿パスなし・ファイルなし、空の名簿、保存済みの名前による登録を収録  |
| 8   | 名簿が無いケースのテストの時間切れを直す           | DEV    | done | 空の `.git` を実際の `git init` に置き換え、ブランチ確認の再試行を解消。段階の期待値も追加    |

## 5. 対応結果

PJR-EVNR の決定（3-A）に従い、対話の `init` を provider と人のニックネームの 2 問に変更した。project は作らず、共有設定の `projects` は空にする。ニックネームは手元の `user.nickname` に保存し、この初期保存時だけ名簿との照合を省く。最後に provider の起動コマンドと、`orchestrator brief` の段階 0 から設定を進めることを案内する。

既存の `config init` は既存設定に project を足せず、人の名簿も作らないため、`config init --project <id> --name <name> [--nickname <nickname>]` を追加した。project が未設定の共有設定だけを対象とし、省略時は手元の `user.nickname` で人の名簿・登録簿を作る。project 作成後は人の名簿との照合を行う。`brief` の段階 0 の次の一手もこの入口へ更新した。

`--yes`・`--project` の一括設定は既存の生成経路を維持した。旧対話の細部のテストは明示的な project を使う収集テストとして維持し、新しい 2 問の単体テストと空のディレクトリからの結合テストを追加した。既存の一括設定の回帰テストを含め、実行は親 runner に委ねる。

変更先は `cli:src/commands/init.ts`、`cli:src/commands/config.ts`、`cli:src/commands/cli-program.ts`、`cli:src/init/init.ts`、`cli:src/shared/local-user-config.ts`、`cli:src/shared/specdojo-config.ts`、`cli:src/shared/specdojo-config-commands.ts`、`cli:src/orchestrator/brief.ts`、`cli:tests/src/init/init.test.ts`、`cli:tests/src/init/init-onboarding.integration.test.ts`、`cli:tests/src/orchestrator/brief.test.ts`、および以下の関連仕様・ガイド。保護された設定と `CHANGELOG.md`、result、登録簿の状態は変更していない。

整形・変更した Markdown の検査・差分の空白検査を通過。`npx specdojo catalog validate --project prj-0001` も終了コード 0。カタログ検証には設定上の cli の参照先に文書が見つからない警告があり、親 runner の環境で再確認する。型検査・単体テスト・結合テスト・文書テストなどの親検証は runner が実行する。

### 再開時の修正

- `src/shared/specdojo-config-commands.ts` から `init` の import を除き、`src/commands/config.ts` で project 初期化の関数を接続した。CLI の入口もこのコマンド層を使う。共有層から機能への依存と、共有設定から `init`・登録簿へ戻る循環依存を解消した。
- 新規結合テストの登録簿の期待先を、既存の生成先 `controls/project-register/generated/pjr-index.md` に修正した。`--yes`・`--project` の生成処理は維持し、2 問の対話で project・登録簿・名簿を作らないケースと分けて検証する。
- `tests/src/register/dependency.test.ts` の失敗ログは、mock した Git の ref 判定が使われず、参照不可の WARN になっていた。上記の循環依存を除去し、WARN の文面・依存関係の判定・設定の読み方は変更していない。単体テストの合否は親 runner が再確認する。
- 親検証に指定された lint・型検査・単体／結合テストは executor で重複実行せず、runner に委ねる。作業表 No. 5 はそのため `open` のままとする。

### 2 回目の実行の対応

`cli:src/shared/specdojo-config.ts` の設定読み込みと `cli:src/orchestrator/brief.ts` で、人の名簿ファイルが存在するときだけ `user.nickname` を照合するようにした。設定なし・`projects` が空・`members_path` が未設定・名簿ファイルが無い間は保存済みの名前を使い、`brief` は `missing-nickname` を示さない。名簿が存在すれば従来どおり人の nickname・別名と照合し、agent の名前や名簿に無い名前は拒否する。空・読み取り不能の名簿を「まだ無い」とは扱わない。

段階 0 での最初の人の登録は既存の `config init --project <id> --name <name>` が保存済みの `user.nickname` を使って行うため、生成処理の追加変更は不要だった。この経路の単体テストを `cli:tests/src/init/init.test.ts` に追加した。`cli:tests/src/orchestrator/brief.test.ts` に名簿が無い 4 ケース、`cli:tests/src/shared/local-user-config.test.ts` に空の名簿でも照合するケースを追加し、既存の `cli:tests/src/init/init-onboarding.integration.test.ts` に対話直後の注意の検証を足した。設定・コマンドリファレンスにも照合を省く条件を反映した。

変更ファイルの Prettier 整形、変更した Markdown の markdownlint、両リポジトリの `git diff --check` は通過した。`npx specdojo catalog validate --project prj-0001` は終了コード 0 で、設定上の cli の参照先に文書が見つからない既存の警告がある。追加したテスト・型検査・lint 全体の実行と参照先の再確認は親 runner に委ねる（No. 5）。result は executor では編集せず、この対応と検証結果を報告で申し送る。

### 単体テストの時間切れへの対応

`no-members-path` と `missing-file` は project が存在するため、`collectBriefFacts` がブランチの有無を Git で調べる。テストが作った空の `.git` ディレクトリは有効なリポジトリではなく、共通 Git 処理が一時障害として 2・5・10 秒（計 17 秒）の再試行に入っていた。待機関数を記録に置き換えた診断でこの経路を確認した。

fixture を commit の無い実際の `git init -b main` で作るように修正し、project の無いケースは段階 0、project のある 2 ケースは段階 1 になることも検証する。タイムアウト値と共通 Git の再試行処理は変更していない。独立した診断で実際の `collectBriefFacts` を呼び、設定なし 42 ms・project なし 6 ms・名簿パスなし 8 ms・名簿ファイルなし 8 ms で返り、保存済みの名前を使い、設定エラーとニックネーム未設定の注意が無いことを確認した。単体テストの再実行は親検証に委ねる（No. 5）。

### CHANGELOG に書く事項

- 対話の `specdojo init` をオーケストレーターの provider とニックネームの 2 問に簡略化。project は起動後の会話で設定する。`config init --project <id> --name <name>` で保存済みのニックネームから最初の project・人の名簿・登録簿を作成できる。既存のオプションによる一括設定は維持。
- 対話の init 直後など人の名簿がまだ無い間は、`orchestrator brief` が保存済みの `user.nickname` を使い、ニックネーム未設定の注意を出さない。名簿ができた後は人の nickname・別名との照合を行う。

## 6. 関連ドキュメント

- [[prj-0001:pjr-evnr-onboarding-stages-decision|オンボーディングの決定]]
- [[prj-0001:pjr-ew25-orchestrator-brief-command|段階の判別と手元のニックネーム]]
- [[bps-init-required|初期セットアップ・必須プロセス]]
- [[specdojo:quick-start-guide|Quick Start ガイド]]
- [[specdojo:command-reference|CLIコマンドリファレンス]]
- [[specdojo:specdojo-config-reference|SpecDojo 設定リファレンス]]
