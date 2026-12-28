---
specdojo:
  id: prj-0001:pjr-453m-register-show-command
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T00:34:47Z"
  due_on: null
  completed_at: "2026-12-28T03:17:35Z"
  conclusion: 項目 1 件の最新の個票と、対応する commit をまとめて見せる register show を足した。0.23.0 に入る
  commit_type: feat
  commit_scope: register
---

# PJR-453M register の項目 1 件の中身と、対応する commit をまとめて見せるコマンドを足す

## 1. 概要

最新の個票の章と、製品側の commit と差分を、確かめるときに 1 回で見られるようにする。

## 2. 入力

- 由来: 2026-12-28、indie が「オーケストレーターが script を書いて実行している部分は specdojo コマンドに取り込んだほうがいい」と述べ、案を承認した
- 入れる版: 0.23.0
- 今の回避: オーケストレーターが、同期用のブランチから個票を読み、製品のリポジトリで `Refs:` の行を探して差分を出すスクリプトを毎回使っている
- 登録簿の同期（`sync`）が有効な project では、手元の作業ツリーの個票が最新とは限らない

## 3. 完了条件

- ID を渡すと、最新の個票の状態・概要・入力・完了条件・作業内容・対応結果を表示する（案: `register show <ID>`）。同期が有効なときは同期用のブランチから、無効なときは作業ツリーから読み、どちらを読んだかを示す。
- 章を選べる。JSON でも出せる。
- `repos` のリポジトリごとに、その項目を `Refs:` で指す commit の一覧と、変えたファイルの要約を示す。まだ統合先に入っていないブランチの commit も、ブランチの名前とともに示す。差分の全文は、指定したときだけ出す。
- 読むだけで、ファイル・ブランチ・commit を変えない。agent の環境でも使える。
- 無い ID では、近い ID か探し方を示して止まる。
- 機能の名前・引数は案である。今あるコマンドの作りと名前の付け方に合わせて決め、変えた場合は理由を対応結果に書く。
- コマンドリファレンス（日本語と英語）とヘルプに書いてある。英語版の翻訳元のハッシュを更新してある。
- 上の場合分けを、テストで確かめてある。使い捨てのリポジトリで実際に動かした結果を、対応結果に書いてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                       |
| --- | -------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------ |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | 由来は利用者の承認で、先行する項目は無い。`register log` の作りと `Refs:` の付き方を調べた |
| 2   | 直してテストを足す                     | DEV  | done | `register show` と統合テスト 15 件                                                         |
| 3   | 対応結果にまとめる                     | DEV  | done | -                                                                                          |

## 5. 対応結果

`specdojo register show --id <PJR-ID> [--section <章>]... [--diff] [--json]` を足した。仕様はコマンドリファレンス（register）の「register show」に書いた。

### 5.1. 決めたこと

- ID は、案の位置引数ではなく `--id` で渡す。`register` のほかのコマンドが、どれも `--id` で項目を指すため。
- 章は `--section`（繰り返し可）で選ぶ。`register update --section` と同じ指定で、日本語と英語のどちらの章の名前でも選べる。省くと、種類ごとに違う章も漏らさないよう全部を出す。
- `repos` のほかに、プロジェクトのリポジトリの commit も出す。`repos` の無い project と、文書だけを変える項目でも使えるようにするため。登録簿と実行記録だけの commit は件数だけを出す。
- 取り込んだだけの merge は件数だけを出す。merge 自身が変更を持つときは出す。
- 対応は `Refs:` だけで決め、題名からは推測しない。
- `git fetch` はしない。リモート追跡のブランチを変えるため。手元に無い変更まで見るときは、先に fetch する。
- 同期が有効でも専用ブランチが手元にもリモート追跡にも無いときは、警告して作業ツリーから読む。
- 安定度は `register log` と同じ `experimental` にした。出力の形を使いながら直せるようにするため。

### 5.2. 変えたもの

- 実装: `cli:src/register/show.ts`・`cli:src/register/show-command.ts`（新規）、`register.ts`・`section.ts`・`log.ts`・`log-command.ts`・`ref-snapshot.ts`（部品の共有と登録）、`cli:src/shared/agent-role.ts`（agent の環境で通す）、`cli:src/shared/command-stability.ts`
- テスト: `cli:tests/src/register/show.integration.test.ts`（新規）、`agent-role-guard.test.ts`、`command-shape.snapshot.json`
- 文書（日本語と英語）: コマンドリファレンスの本体と register、登録簿運用ガイドの「台帳の変更を追う」。オーケストレーター向けリファレンスの agent が使えるコマンド一覧にも `register show` を追加し、英語版の翻訳元ハッシュを更新した。`index stale-translations` で古い翻訳が 0 件になった。

### 5.3. 確かめたこと

統合テスト 15 件と、再開後の `tests/src/commands/agent-role-guard.test.ts` 68 件が通った。使い捨てのリポジトリ（同期が有効な project と、隣の `cli`）でも、CLI を別のプロセスで起動して確かめた。どれも約 1 秒で終わった。

統合の前:

```text
$ specdojo register show --id PJR-AB12
PJR-AB12 合計の丸めを直す
status: in-progress  type: todo  priority: medium  owner: DEV
registered: 2026-12-28  due: -  completed: -
read from: refs/heads/project/prj-0001/sync/register (45cb61d7e) docs/ja/projects/prj-0001/register/pjr-ab12-fix-rounding.md
（章は省略）
Commits with "Refs: prj-0001:PJR-AB12"

cli (integration branch develop): 1
  5b320052e  2026-12-28  fix: 合計を四捨五入する
    NOT in develop; on exec/prj-0001-PJR-AB12
    A  src/total.ts  +1 -0

project (integration branch develop): 0 (left out: 1 bookkeeping)
```

- 統合の後は `in develop` に変わり、`--diff` で差分の全文が、`--json` で同じ内容が JSON で出た。
- 無い ID の `PJR-AB13` は、`Similar IDs:` に `PJR-AB12` を、続けて `register log` での探し方を示し、終了コード 1 で止まった。
- executor の環境（`SPECDOJO_AGENT_ROLE` あり）で動き、前後で作業ツリーの状態と ref は変わらなかった。この環境では起票のコマンドが使えないため、実演の個票と専用ブランチはファイルと Git で直接作った。

### 5.4. 残ること

- 実物の登録簿（2,000 件超）とプロダクトの履歴では動かしていない。agent の Git の入口が、隣のリポジトリの履歴の読み取りを断ったため。統合の後、オーケストレーターが `register show --id PJR-453M` を実物で流し、出力と時間を確かめる。
- 確かめた後、今のスクリプトをこのコマンドに置き換える。

### 5.5. CHANGELOG に書く事項

- 区分: 追加
- 文案: `specdojo register show --id <PJR-ID>` を足しました。1 つの登録項目の最新の個票と、その項目を `Refs:` で指す commit を、統合の前のブランチのものも含めてまとめて見られます。章の指定（`--section`）、差分の全文（`--diff`）、JSON（`--json`）に対応し、読み取り専用で agent の環境でも使えます（PJR-453M）。

- 残ることの確かめ（オーケストレーター、2026-12-28）: 実物の登録簿で `register show --id PJR-453M` と `--json` を流し、2〜4 秒で個票と commit が正しく出た。似た ID の案内も確かめた。

## 6. 関連ドキュメント

- [[specdojo:command-reference-register|CLIコマンドリファレンス（register）]]
- [[specdojo:register-operation-guide|登録簿運用ガイド]]
