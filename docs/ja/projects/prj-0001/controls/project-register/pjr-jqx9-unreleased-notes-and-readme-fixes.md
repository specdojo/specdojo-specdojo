---
specdojo:
  id: prj-0001:pjr-jqx9-unreleased-notes-and-readme-fixes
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
  registered_at: "2026-12-26T15:24:49Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-26T16:03:41Z"
  conclusion: 移行の注意の抜けと誤りを直し、README の close の説明を実装に合わせた
  derived_from:
    - PJR-E0ZP
---

# PJR-JQX9 移行の注意の抜けと、README の close の説明を直す

## 1. 概要

公開前のレビューで見つかった、変更履歴の移行の注意の抜けと、README の close の説明の食い違いを直す。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- `CHANGELOG.md` の Unreleased を、この項目では直してよい。次を直してある。
  - 「移行の注意」に、agent の環境で一覧に無いコマンドを拒む変更（PJR-0ETK）の影響と、拒まれるコマンドの例、代わりに流す主体、通る一覧の場所を書いてある。PJR-94X6 で増えた保護の場所を agent に直させている task は人が行うこと、版の食い違う環境（PJR-B8M4）の注意も同じ節で読める。
  - PJR-7FAS の更新は `update --files-only` を先に案内し、`--force` は手直しを上書きすることと、`--protect-main` を付け直す必要があることを書いてある。PJR-ACZD は、VS Code の端末の askpass に頼る環境が当たることを例として書いてある。
  - PJR-KYX0 の項の「`full` か `--slidev`」を今の動きに合わせ、PJR-26KJ の道具の一覧に、実際に足した ripgrep を含める。どちらもコードで確かめてある。
- `README.ja.md`・`README.md` の close の説明が、止まる条件（作業内容の表の行）と警告だけの章の違いで、実装と Quick Start の説明に合う。
- agent の許可の一覧そのもの、`src`、`templates` は変えない。
- 変更履歴のファイル（この項目で明示した場合を除く）・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                         |
| --- | ------------------------------------ | ---- | ---- | ------------------------------------------------------------ |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | done | `src` と、導入済みの公開版 0.21.0 の `dist` を読んで確かめた |
| 2   | 直してテストを足す                   | DEV  | done | 変更は文書だけで動きが変わらないため、テストは足していない   |
| 3   | 検証し、対応結果にまとめる           | DEV  | done | 整形を流した。全件のテストと lint は親の検証に任せた         |

## 5. 対応結果

### 5.1. 実施内容

根拠はすべてコードを読んで確かめたもので、該当のコマンドは動かしていない。

| 対象                                | 直した内容                                                                                                                               | 根拠                                                                                        |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `cli:CHANGELOG.md` の PJR-0ETK      | 移行の注意に、影響・拒まれるコマンドの例・代わりに流す主体・通る一覧の場所を足した                                                       | `cli:src/shared/agent-role.ts`                                                              |
| 同 PJR-94X6                         | 増えた保護の場所を agent に直させている task は人が行うことを足した                                                                      | `cli:src/exec/agent-protected-config.ts`                                                    |
| 同 PJR-B8M4                         | 版をそろえる注意と記録し直しの案内を、「不具合修正」から移行の注意へ移した。0.21.0 が新しい `recommended` を `full` と見誤る場合も書いた | 0.21.0 の `dist/update/generated-drift.js`（shellcheck の有無で `full` と決める）           |
| 同 PJR-7FAS                         | `update --files-only` を先に案内し、`--force` の上書きと `--protect-main` の付け直しを書いた。GitHub Actions だけの環境も対象に含めた    | `cli:src/update/generated-drift.ts`、`cli:src/shared/lefthook-scaffold.ts`                  |
| 同 PJR-ACZD                         | VS Code の端末の askpass に頼る環境の例と、`orchestrator attach` の fetch も当たることを足した                                           | `cli:src/shared/git-network.ts`、`cli:src/orchestrator/attach-fetch.ts`                     |
| 同 PJR-KYX0                         | 「`full` か `--slidev`」を「`--slidev`」にした                                                                                           | `cli:src/init/init.ts`（preset は Slidev を選ばない）                                       |
| 同 PJR-26KJ                         | 道具の一覧に ripgrep を足した                                                                                                            | `cli:src/devcontainer/scaffold.ts`（0.21.0 では `full` だけに入る）                         |
| `cli:README.ja.md`・`cli:README.md` | close が止まるのは作業内容の表の行で、ほかの章の `_TODO_` は警告だけと書いた                                                             | `cli:src/register/work-table.ts`・`transition-commands.ts`・`update.ts`、Quick Start ガイド |

### 5.2. 迷った点

- GitHub Actions だけの環境には、PJR-E0ZP と PJR-2N4V が `config scaffold --github-actions --force` の案内を勧めていた。今のコードでは `update --files-only` が同じスクリプトを比べる（PJR-TNS0）ため、案内を `update --files-only` にそろえた。
- 計画の todo が使う 5 つのコマンド（`catalog plan scaffold` など）は、今は拒まれるが、拒まれる例に挙げていない。通すかどうかを PJR-CR0D で決めるため。
- README には翻訳元のハッシュの欄が無いため、ハッシュの更新は無い。

### 5.3. CHANGELOG に書く事項

なし。Unreleased はこの項目で直した。README の直しは説明だけで、動作は変わらない。

### 5.4. 残課題

- PJR-CR0D の対応をしないまま公開する場合は、PJR-0ETK の移行の注意に、計画の todo が使う 5 つのコマンドも拒まれることを足す。
- PJR-TNS0 の変更の項が Unreleased に無い。載せるかはオーケストレーターが決める。

## 6. 関連ドキュメント

- [[prj-0001:pjr-e0zp-unreleased-docs-review|PJR-E0ZP]]、[[prj-0001:pjr-2n4v-unreleased-upgrade-review|PJR-2N4V]]: 指摘の元
- [[prj-0001:pjr-cr0d-agent-planning-commands-allowed|PJR-CR0D]]: 計画の todo が使うコマンドの扱い
- [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（オーケストレーター）]]: agent の環境で通すコマンドの一覧
