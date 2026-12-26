---
specdojo:
  id: prj-0001:pjr-tns0-brief-start-point-and-actions-drift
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
  registered_at: "2026-12-26T15:24:04Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-26T16:03:21Z"
  conclusion: 案内の起点を今の commit と main の関係で決め、GitHub Actions だけの環境でも検査のスクリプトの差分を示すようにした
  derived_from:
    - PJR-2N4V
---

# PJR-TNS0 統合ブランチを作る案内の起点と、GitHub Actions だけの環境の更新の差分を直す

## 1. 概要

main に設定が無いのに main から統合ブランチを作る案内と、GitHub Actions だけの環境で検査のスクリプトの差分が出ない点を直す。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- `orchestrator brief` の段階 1 の案内は、今の commit が手元の `main` に含まれるときだけ `main` を起点にし、含まれないときは今の commit を起点にする。`develop` で `init` した環境で、案内に従っても `.specdojo` が消えないことを、使い捨てのリポジトリのテストで確かめてある。`init` の「次の手順」も同じ判断になる。
- `init` の `next.bootstrap` の 3 番目の番号の後に空白がある（日英）。`src/init/init.ts` の、`develop` で始めるという古いコメントが今の案内と合う。
- GitHub Actions だけを使う環境（`lefthook.yml` が無い）でも、`update --files-only` が `tools/specdojo-evidence-scan.mjs` の差分を示す。両方を使う環境で同じファイルを 2 度示さない。`--apply-unmodified` と「残す」記録も同じように働く。
- 変更履歴のファイル（この項目で明示した場合を除く）・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                           |
| --- | ------------------------------------ | ---- | ---- | -------------------------------------------------------------- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | PJR-2N4V の問題 1・4 の場所と `init` の文言を読んだ            |
| 2   | 直してテストを足す                   | DEV  | done | cli の 5 つのソース、4 つのテスト、日英 2 組の文書を直した     |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 変えた範囲のテスト・型検査・整形は通った。全件は親の検証で見る |

## 5. 対応結果

### 5.1. 実施内容

- 統合ブランチの起点（`cli:src/orchestrator/brief.ts`）: 手元に `main` があるかだけを見ていた判定を、今の commit が手元の `main` に含まれるか（`git merge-base --is-ancestor HEAD refs/heads/main`）に変えた。含まれないときは起点を付けず、今の commit から分ける。案内の文は `from the current commit` とした。
- `init` の「次の手順」（`cli:src/init/init.ts`、`cli:src/init/messages/`）: 統合ブランチを作る手順のコマンドを、今のブランチが `main` のときは `git switch -c <統合ブランチ> main`、ほかのブランチでは起点なしで出す。手順 1 の commit の後に今の commit が `main` に含まれるのは、今のブランチが `main` のときだけのため、`orchestrator brief` と同じ結果になる。
- `init` の文言: `next.bootstrap` の 3 番目の番号の後に空白を足した（日英）。`initialIntegrationBranch` のコメントは、README と Quick Start の手順が `main` で始める今の案内に合わせた。
- GitHub Actions だけの環境（`cli:src/update/generated-drift.ts`）: `github-actions` の比較に `tools/specdojo-evidence-scan.mjs` を加えた。hook と workflow の両方を使う環境では、先に比べる `lefthook` の側で 1 度だけ示す。候補の作りはほかの配布物と同じため、`--apply-unmodified` と「残す」記録もそのまま働く。
- 文書: コマンドリファレンスの段階 1 の説明と、`update --files-only` の対象の説明を日英で直し、英語版の `translated_from` のハッシュと日付を更新した。

### 5.2. 成果物

| 場所                                                                | 内容                                                                                       |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `cli:src/orchestrator/brief.ts`                                     | 起点の判定と案内の文                                                                       |
| `cli:src/init/init.ts`、`cli:src/init/messages/ja.ts`・`en.ts`      | 「次の手順」のコマンド、番号の後の空白、コメント                                           |
| `cli:src/update/generated-drift.ts`                                 | `github-actions` の比較の対象と、重なるファイルの扱い                                      |
| `cli:tests/src/orchestrator/brief.integration.test.ts`              | `develop` に設定を commit した使い捨てのリポジトリで、案内に従っても設定が残ることの確認   |
| `cli:tests/src/init/init-first-run.integration.test.ts`             | `main` の外のブランチで `init` したときの「次の手順」と `brief` の案内、`.specdojo` の確認 |
| `cli:tests/src/init/init-onboarding.integration.test.ts`            | 3 番目の番号の後の空白                                                                     |
| `cli:tests/src/update/generated-drift.test.ts`                      | workflow だけの環境の差分と適用、両方を使う環境で 1 度だけ示すこと、「残す」記録           |
| `cli:docs/ja/specdojo/references/command-reference-orchestrator.md` | 段階 1 の次の一手（英語版も同じ）                                                          |
| `cli:docs/ja/specdojo/references/command-reference-setup.md`        | `update --files-only` の対象（英語版も同じ）                                               |

### 5.3. 検証

cli の作業ツリーで流した。全件のテストと lint は親の検証で確かめる。

- `npx vitest run tests/src/update tests/src/shared/github-actions-scaffold.test.ts tests/src/init tests/src/orchestrator/brief.test.ts`: 19 ファイル 274 件が通った。
- `npx vitest run --config vitest.integration.config.ts` に、変えた 3 つの統合テストを渡した: 42 件が通った。
- `npx tsc -b --noEmit`: エラーなし。
- 変えたファイルの `npx eslint`: エラーなし（`src/init/init.ts` の行数の警告は前からある）。`npx prettier --check` と、変えた文書 4 件の `npx markdownlint` も通った。

### 5.4. CHANGELOG に書く事項

変更履歴のファイルは変えていない。

| 区分       | 文案                                                                                                                                                                                                                                                             |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 不具合修正 | `orchestrator brief` の段階 1 と `init` の「次の手順」は、今の commit が手元の `main` に含まれるときだけ `main` から統合ブランチを作るよう案内します。`develop` などで `init` の結果を commit した環境で、設定の無いブランチへ切り替わっていました（PJR-TNS0）。 |
| 不具合修正 | `update --files-only` は、`lefthook.yml` が無く GitHub Actions の workflow だけを使う環境でも `tools/specdojo-evidence-scan.mjs` を比べます（PJR-TNS0）。                                                                                                        |
| 不具合修正 | `init` の「次の手順」の 3 番目の番号の後に空白が無かった点を直しました（PJR-TNS0）。                                                                                                                                                                             |
| 移行の注意 | PJR-2N4V の問題 4 が勧めた「CI だけの場合は `config scaffold --github-actions --force`」の追記は、この修正の後は `update --files-only` で取り込めると書く形でよい。                                                                                              |

### 5.5. 迷った点と選んだ理由

- 別の project の統合ブランチの上で 2 つ目の project の設定を commit した場合、これまでは `main` を起点に案内していたが、今は今の commit から分ける。その project の途中の記録が新しいブランチに入るが、完了条件のとおり、設定の無いブランチへ切り替わる方を避けた。設定を commit する前（Git ブランチ標準の手順）は、今の commit が `main` に含まれるかで決まり、`main` の上なら前と同じである。
- 両方を使う環境で `tools/specdojo-evidence-scan.mjs` を示すグループは、比べる順が先の `lefthook` にした。前の版と同じ表示になり、記録はパスで引くためどちらでも判定は変わらない。
- `init` の「次の手順」は commit の前に出るため、Git に問い合わせず、今のブランチの名前で決めた。
- _ASSUMPTION_: 英語版 2 件の `translated_from` のハッシュは、直す前に日本語版と合っていたものとして、今の日本語版のハッシュに更新した。executor の環境では cli の `git` を流せず、直す前の一致は確かめていない。親の検証（`npm run test:docs`）か `specdojo index stale-translations` で見てほしい。

### 5.6. 残課題

- 変更履歴への反映（5.4 の文案）。
- PJR-2N4V の問題 2・3・5〜8 は、この項目の範囲に含めていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-2n4v-unreleased-upgrade-review]]: 指摘の元（問題 1・4）。
- [[specdojo:command-reference-orchestrator]]: 段階 1 の次の一手の説明。
- [[specdojo:command-reference-setup]]: `update --files-only` の対象の説明。
