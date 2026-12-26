---
specdojo:
  id: prj-0001:pjr-v67a-plan-only-run-validate-warning
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-26T07:11:27Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-26T09:10:13Z"
  conclusion: exec plan だけの run に、exec validate が evidence と result の欠けを警告しないようにした
  derived_from:
    - PJR-N6Q2
  commit_type: fix
  commit_scope: exec
---

# PJR-V67A exec plan だけの run に、exec validate が欠けの警告を出さないようにする

## 1. 概要

計画だけを作った run で、まだ無いのが当然の evidence と result が欠けとして警告される

## 2. 入力

- indie が 2026-12-26 の会話で起票を承認した
- 0.21.0 のレビュー（PJR-N6Q2）の起票の候補 No.12。2026-12-26 に今の develop の版でも再現した（警告 2 件、終了コードは 0）

## 3. 完了条件

- `exec plan` だけを流し、まだ実行していない run について、`exec validate` が evidence と result の欠けの警告を出さない。
- 実行を始めた後に evidence や result が欠けた run は、今までどおり警告する。計画だけの run と区別する根拠が、対応結果に書いてある。
- `--records-only` を含む、同じ検査を使うほかの経路でも扱いがそろっている。
- 計画だけの run と、記録が欠けた run の両方のテストがある。
- 一時のリポジトリで `init`・起票・`exec plan`・`exec validate` を順に流し、欠けの警告が出ないことを確かめてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                         |
| --- | -------------------------------------------- | ---- | ---- | -------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | `exec plan` が plan に印を付ける方式にした   |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | ガイドとコマンドリファレンスは日英とも直した |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 全件のテストと lint は、親の検証で確かめる   |

## 5. 対応結果

`exec plan` だけの run について、`exec validate` は evidence と result の欠けを警告しなくなった。

### 5.1. 計画だけの run と区別する根拠

- `exec plan` は、run のディレクトリに plan だけがあるとき、plan の frontmatter に `run_state: not_started` を書く。
- その plan で実行を始めると、runner が result を作る時に印を外す。`exec run` が自分で作る plan には、初めから印が無い。
- 検査は、ディレクトリに `plan.md` だけがあり、かつ印がある run を、欠けとして扱わない。result・evidence・`pipeline-state.json`・ログのどれかがあれば、実行を始めた run として今までどおり検査する。

ファイルの有無だけでは区別しなかった。`exec run` も起動の途中で止まると plan だけを残し、この run は今までどおり知らせる必要があるため。

### 5.2. ほかの経路

判定は、検査の共通の関数 `missingRunRecords`（`cli:src/exec/validate-records.ts`）に置いた。次の経路で扱いがそろう。

- 通常の `exec validate`、`--records-only`、`--records-only --commit <rev>`（CI と pre-push の検査）。`--commit` は、作業ツリーではなく `<rev>` の plan の印を読む。
- 実行後の記帳の commit と、`exec run --register --force-restart` の古い記録の片付け。計画だけの run は、不完全な記録として扱わない。

### 5.3. 変えたファイル

- 実装: `cli:src/exec/planned-run.ts`（新規。印を付ける・外す・判定する）、`cli:src/exec/validate-records.ts`、`cli:src/exec/validate-records-commit.ts`、`cli:src/exec/results.ts`、`cli:src/exec/commands.ts`、`cli:src/exec/types.ts`
- schema: `cli:docs/specdojo/schemas/v1/exec-plan-frontmatter.schema.yaml`（任意の項目 `run_state` を追加）
- テスト: `cli:tests/src/exec/planned-run.test.ts`（新規）、`cli:tests/src/exec/planned-run.integration.test.ts`（新規）、`cli:tests/src/exec/validate-records-commit.integration.test.ts`
- 文書: plan/result ライフサイクルガイドとコマンドリファレンス（exec）の日英（翻訳元のハッシュも更新）、業務データ辞書（実行計画・実行結果）

### 5.4. 検証

- 一時のリポジトリで `init`・起票・`exec plan`・`exec validate` を順に流し、欠けの警告が出ないことを確かめた。`--records-only` と `--commit HEAD` も終了コード 0 だった。各コマンドの処理をテストの中から呼ぶ形で、`planned-run.integration.test.ts` に残した。
- 同じ run の印を外すと、通常は警告 2 件と終了コード 0、`--records-only` はエラー 2 件と終了コード 1 になることも確かめた。
- 変えた範囲のテスト、型検査、整形の検査は通った。

### 5.5. 残ること

- この版より前の `exec plan` で作った run には印が無いため、警告が続く。起動の途中で止まった run と区別できないため、自動では印を付けない。要らない run はディレクトリを消し、要る run は `exec plan` をやり直す。
- 印を知らない古い版の CLI は、計画だけの run を今までどおり欠けとして報告する。
- 保護された設定の変更は要らない。

### 5.6. CHANGELOG に書く事項

- 区分: 修正
- 文案: `exec plan` で plan だけを作り、まだ実行していない run について、`exec validate`（`--records-only`・`--commit` を含む）が result と evidence の欠けを報告しないようにしました。`exec plan` が plan の frontmatter に `run_state: not_started` を書き、実行を始めると外します。実行を始めた後の欠けは、今までどおり報告します。前の版で作った plan だけの run は、`exec plan` をやり直すと対象になります（PJR-V67A）。

## 6. 関連ドキュメント

- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]
- [[specdojo:command-reference-exec|CLIコマンドリファレンス（exec）]]
- [[bdd-exec-plan-result|業務データ辞書（実行計画・実行結果）]]
