---
specdojo:
  id: prj-0001:pjr-2ae7-change-scope-ignore-branch-names
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T15:20:13Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-KCT1
---

# PJR-2AE7 個票に書いたブランチ名を、変更する場所のパスとして読まない

## 1. 概要

完了条件などに逆引用符で書いた feature/next-0230 がパスと読まれ、同じ名前を書いた項目どうしが「対象が重なる」として始まらない

## 2. 入力

- 2026-12-28、PJR-KCT1 が `[scope] PJR-KCT1 blocked by unintegrated PJR-DE1B: project:feature/next-0230 <> project:feature/next-0230` で始まらなかった
- 重なりの判定は `cli:src/exec/run/change-scope.ts`

- 2 回目（2026-12-29）: 1 回目の直しは `hotfix/0.22.4` に入っているが、元の状況は直っていない。枝の名前をプロジェクトのリポジトリでしか探さないため、宣言したプロダクト（`cli`）にだけある枝の名前が、今も場所に数えられる。オーケストレーターが、`inferChangeScope` に元の文を渡して確かめた（`project:feature/next-0230` と `project:hotfix/0.22.4` が残る）

## 3. 完了条件

- リポジトリに実在する枝の名前（手元と追跡中のリモート）と一致する語は、変更する場所に数えない。同じ名前のパスが実在するときは、今までどおり場所として数える
- 枝でもパスでもない語の扱いは変えない
- 上の場合分けのテストがある。ガイドの説明に影響があれば日英で直し、翻訳元のハッシュを更新してある
- 対応結果に「CHANGELOG に書く事項」がある。全件のテストと lint は親の検証で確かめる

- 2 回目: 宣言したリポジトリ（`repos[]`）にだけある枝・タグの名前も、同じ名前のパスがプロジェクトにも、そのリポジトリにも無いときは、変更する場所に数えない。手元に無いリポジトリは飛ばす
- 2 回目: 枝の一覧の取得は、リポジトリごとに 1 回だけ、要るときにだけ行う
- 2 回目: プロジェクトとプロダクトの 2 つの使い捨てのリポジトリを作り、プロダクトにだけある枝の名前を書いた 2 件が、互いに妨げられないことをテストで確かめてある

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ                                                                                    |
| --- | ---------------------------------- | ---- | ---- | --------------------------------------------------------------------------------------- |
| 1   | 場所の読み取りを直し、テストを書く | DEV  | done | 本文の抽出経路で ref の除外を共通化し、実在パスを優先。回帰テストと日英ガイドを更新した |

## 5. 対応結果

- `cli:src/exec/run/change-scope.ts`: 本文から抽出した語の Git ref 判定を共通化し、拡張子のある枝名が別の抽出経路でパスに戻るのを防いだ。同名のファイル・ディレクトリが実在する場合は従来のパス判定を優先し、明示対象は維持する。
- `cli:tests/src/exec/run/change-scope.test.ts` と `cli:tests/src/exec/run/change-scope.integration.test.ts`: ローカル枝・追跡中のリモート枝（remote 名あり・なし）、同名の実在パス、明示対象、ref に一致しない語、ref 一覧取得失敗の回帰テストを追加・維持した。同じ枝名を記載した独立した変更が未統合の予約で妨げられないこともテストする。全件テストと lint は親 runner が実行する。
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md` と英訳: 本文の ref 名の除外と同名パス優先の説明をそろえ、英訳の翻訳元ハッシュを更新した。
- 検証: 変更ファイルの Prettier 整形、日英ガイドの active-content 検査、差分の空白検査を実施した。カタログ検証では参照先文書の未検出と sample 宣言に関する警告が出るため、検証の限界として申し送る。
- CHANGELOG に書く事項: `exec run` の変更範囲推定で、本文の Git ブランチ・タグ名を同名の実在パスがない場合だけ除外し、拡張子のある枝名による不要な順番待ちと、同名パスの予約漏れを防ぐ。
- 残課題: なし。

## 6. 関連ドキュメント

- [[specdojo:exec-operation-guide|exec運用ガイド]] の「変更範囲が重なる項目の順番待ち」。
