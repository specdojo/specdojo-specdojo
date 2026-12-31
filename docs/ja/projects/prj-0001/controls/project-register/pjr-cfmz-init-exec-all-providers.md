---
specdojo:
  id: prj-0001:pjr-cfmz-init-exec-all-providers
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-31T10:48:20Z"
  completed_at: "2026-12-31T13:12:21Z"
  conclusion: init が全 provider の実行の設定を置き、割り当てと起動用の script は選んだ provider だけにした。後から足すのは config scaffold --provider の 1 つでできる
  derived_from:
    - PJR-MZ88
---

# PJR-CFMZ init で全 provider の実行の設定を置き、割り当ては選んだ provider だけにする

## 1. 概要

init の直後から agent に実行を任せられるようにし、後から別の provider を使うときの設定の追加と main の更新を無くす

## 2. 入力

- PJR-MZ88 の決定に従う。0.24.0 に入れる
- 全 provider を選んだ init --exec の出力は 54 ファイル、claude だけなら 32 ファイル（2026-12-31 に一時フォルダで確かめた）

## 3. 完了条件

- 新しいリポジトリで `init`（対話・オプションの両方）を流すと、選んだ provider によらず、全 provider の agent の定義・権限の設定・agent の名簿・起動の設定がそろう。project を作らない対話の `init` でも同じ。`--exec` は、付けても今までどおり動く。
- 難しさごとの割り当て（`routing`）と、利用者のリポジトリに書く `orch:` の npm script は、選んだ provider だけを使う。
- 割り当ての無い実行（schedule のタスク・grade など、名簿の優先順で選ぶもの）も、選んでいない provider の agent を自動では選ばない。利用者が agent を名前で指定したときは使える。
- `doctor` は、選んでいない provider の CLI が無くても警告しない。
- `orchestrator brief` は、`init` の直後に agent の実行の設定が無いという注意を出さない。
- 後から provider を選ぶ手順が 1 つのコマンドでできる。`init --exec --provider <name>`・`config scaffold --provider <name>` のどれを使うかは executor が決める。利用者が直した名簿・割り当てを消さずに足す。今は 2 つ目の provider を足しても、既存の 2 ファイルに何も足されない。
- `init` の時点で利用者のリポジトリに検査の npm script が無いと、親の検証（`parent_validations`）が空のままになる。後から script を足したときに反映する方法があるかを確かめ、無ければ小さく直すか、残課題に書く。
- 既存のリポジトリは、設定を変えずに今の形のまま動く。`update` が、使っていない provider のファイルを勝手に足さない。
- 使っていない provider のファイルを置くことで、ほかの道具の動きが変わらないか（例: リポジトリの根の `opencode.json`、`.github/agents/`）を確かめ、結果を対応結果に書く。
- onboarding の skill とオーケストレーター本文に変更が要るときは、文案を個票の対応結果と報告の `handoff` に書く。保護された設定（agent の定義・skill・名簿・npm の設定など）は変えない。
- `init`・`doctor`・設定のガイドとリファレンスを、日本語版と英語版の両方で直す。
- 足した動きの単体テストと、必要な結合テストがある。全件のテストは親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。
- 迷った点は executor が決め、内容と理由を個票の対応結果に書く。`CHANGELOG.md` は変えず、個票の対応結果に区分と文案を書く。

## 4. 作業内容

| No  | 作業                                                              | 担当 | 状態 | メモ                                                             |
| --- | ----------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------- |
| 1   | `init` が全 provider の設定を置き、割り当てを選んだ分だけにする   | DEV  | done | -                                                                |
| 2   | 自動で選ぶ provider の設定 `auto_select_providers` を足す         | DEV  | done | -                                                                |
| 3   | 後から provider と親の検証を足すコマンドを作る                    | DEV  | done | `config scaffold` に足した                                       |
| 4   | `doctor`・`brief`・`update` の動きを確かめ、`update` の案内を直す | DEV  | done | `doctor`・`brief` は動きの変更なし                               |
| 5   | 使っていない provider のファイルがほかの道具に与える影響を調べる  | DEV  | done | 結果は「ほかの道具への影響」。CLI の実機では確かめていない       |
| 6   | テストを足し、ガイドとリファレンスを日英で直す                    | DEV  | done | -                                                                |
| 7   | onboarding の skill の文を反映する                                | DEV  | open | skill は保護された設定のため、文案だけを「skill の文案」に書いた |

## 5. 対応結果

### 5.1. 実施内容

- 新しいリポジトリの `init` は、対話・オプションのどちらでも、選んだ provider によらず、5 つの provider すべての agent の定義・権限の設定・skill・名簿・起動の設定を置く。project を作らない対話の `init` と `--provider none` でも同じ。`--exec` は付けても結果が変わらない（`cli:src/init/init.ts`・`cli:src/init/exec-settings.ts`）。
- `routing` と `orch:` の npm script は、選んだ provider の分だけを書く。
- `exec-defaults.yaml` に `auto_select_providers` を足した。schedule のタスク・`grade`・レビュー・表に当てはまらない個票で agent を自動で選ぶとき、並んだ provider だけを対象にする。名前で指定した agent は一覧に無くても動く。省略すると今までどおり全 provider が対象になる。
- `config scaffold --provider <name>` で、後から provider を足せるようにした。名簿・起動の設定・割り当て・npm script の足りない分だけを、コメントと手直しを残して足す。`init --exec --provider <name>` でも同じように足される。
- `config scaffold --parent-validations` を足した。後から `package.json` に足した検査の script を `pipeline.parent_validations` に反映する方法が無かったためである。すでにある指定は変えない。
- `config scaffold --provider <name> --files-only` を足した。割り当てと npm script を変えず、ファイルだけを置く。`update` は、仕事を任せていない provider にはこの形のコマンドを案内する。
- `doctor` が求める CLI は `package.json` の `orch:` の script から決まるため、変更なしで条件を満たす。`brief` も、2 つのファイルがそろうので注意を出さない。どちらもテストで固定した。
- 既存のリポジトリは、`--exec` を付けない `init` では名簿も起動の設定も足されない。`update` は、手元に 1 つもファイルが無い provider を確かめる対象にしないため、勝手に足さない。どちらもテストで確かめた。
- 日本語版と英語版のクイックスタート・exec 設定ガイド・オーケストレーター運用ガイド・導入と設定のリファレンス・grade のリファレンス・README を直した。英語版の翻訳元のハッシュも合わせた。

### 5.2. 決めたことと理由

- 後から足す標準のコマンドは `config scaffold --provider <name>` にした。`init --exec` は、設定に project が無いと project の文書も作る。`main` の上で provider だけを足したいときに、project の文書が `main` に入るおそれがある。
- 選んだ provider は、名簿の `disabled` でなく `auto_select_providers` で表した。`disabled: true` にすると、名前で指定しても使えなくなる。
- 新しい provider は、代わりの agent がまだ書かれていない難しさに、代わりとして入れる。主に使う agent と `on_rate_limit` は利用者の選択なので変えない。3 つ目以降の provider は、代わりがすべて埋まっていれば `routing` に入らない。使うには `routing` を手で直す。
- 名簿にその provider の agent が 1 人でもいれば、利用者の構成とみて名簿には足さない。
- YAML は書き直さず、行を差し込む。差し込んだ後に読み直し、期待した値と一致しなければ、名簿と起動の設定には何も書かずに止め、手で足す内容を示す。先に置いた agent の定義などのファイルは残る。
- 2 つのファイルが無い既存のリポジトリでは、`config scaffold --provider` は今までどおりファイルを置くだけにした。2 つのファイルは `init --exec` が全 provider の形で作る。
- 既存の動きの変更が 1 つある。2 つのファイルがそろったリポジトリで、使っていない provider の `config scaffold --provider` を流すと、今までのファイルの配置に加えて、名簿と割り当ても足される。

### 5.3. ほかの道具への影響

置かれるファイルと、道具の公式の文書から確かめた。各 CLI を実際に起動しての確かめはしていない。

| ファイル                                      | 影響                                                                                                                                                                                                     |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 根の `opencode.json`                          | 影響がある。OpenCode は project の設定を利用者の設定より優先する。OpenCode を選んでいない人がこのリポジトリで直接起動すると、既定のモデルが手元の Ollama（`ollama-local/gemma4:31b-mlx-work-64k`）になる |
| `.github/agents/`・`.claude/agents/`          | VS Code の Copilot Chat が両方を読み、agent の選択肢に SpecDojo の agent が増える。選ばなければ動きは変わらない                                                                                          |
| `.codex/rules/specdojo.rules`                 | 影響がある。リポジトリを信頼した Codex では、直接起動しても `git push` と `gh` を拒む。Codex を選んだときと同じ、意図した制限である                                                                      |
| `.codex/agents/`・`.opencode/agents/`         | 名前で選ばれる agent が増えるだけで、既定の動きは変えない                                                                                                                                                |
| `.specdojo/claude/`・`.specdojo/antigravity/` | SpecDojo が起動のときに引数で渡すファイルで、直接の起動では読まれない。`.claude/settings.json` は置かない                                                                                                |
| 整形・検査                                    | 配る原本は prettier の検査を通る。利用者の検査がリポジトリ全体を対象にしていれば、対象のファイルは増える                                                                                                 |

`opencode.json` は OpenCode を選んだときと同じ内容で、直接の起動に合わないときは `model` を消すか直せばよい。

### 5.4. skill の文案

`specdojo-onboarding` の「必要になった設定を足す」の、provider の項を次に差し替える。原本は `cli:templates/agent-skills/specdojo-onboarding/SKILL.md` で、本リポジトリの写しも同じ文にする。オーケストレーター本文は、変更しなくても食い違わない。

> - agent に委任する provider を足すときは、`npx specdojo config scaffold --provider <name>` を `--dry-run` で確かめて提案する。名簿と割り当ては手直しを残して足され、新しい provider は代わりの agent に入る。主に使う agent は `exec-defaults.yaml` の `routing` で相談する。以前の版で始めて名簿か `exec-defaults.yaml` が無いときだけ、`init --exec --provider <name> --project <project-id>` を提案する。検査の npm script を後から足したときは `npx specdojo config scaffold --parent-validations` で親の検証に加える。保護設定は executor に書かせず、承認のもとで整える。

### 5.5. CHANGELOG の区分と文案

「移行の注意」:

- 既存のリポジトリは設定を変えずに動きます。ただし、agent の名簿と `exec-defaults.yaml` があるリポジトリで、まだ使っていない provider の `config scaffold --provider <name>` を流すと、ファイルに加えて名簿・割り当ても足すようになりました。ファイルだけを置くときは `--files-only` を付けてください。`auto_select_providers` は新しい設定のため、同じ設定を使う全員が 0.24.0 以降へ上げてから足してください（PJR-CFMZ）。

「追加」:

- `config scaffold --provider <name>` が、手を加えた名簿と割り当てを残したまま、後から使う provider を足せるようになりました（PJR-CFMZ）。
- `exec-defaults.yaml` に `auto_select_providers` を足しました。自動で選ぶ agent の provider を絞ります。省略したときの動きは変わりません（PJR-CFMZ）。
- `config scaffold --parent-validations` を足しました。後から `package.json` に足した検査の script を、親の検証に反映します（PJR-CFMZ）。

「変更」:

- 新しいリポジトリの `init` は、`--exec` が無くても、すべての provider の agent の定義・名簿・起動の設定を置くようになりました。仕事の割り当てと起動 script は、選んだ provider だけです。根の `opencode.json` も置くため、OpenCode を直接使う人は既定の `model` を確かめてください（PJR-CFMZ）。

### 5.6. 残課題

- onboarding の skill の文を、上の文案で反映する（利用者の承認が要る）。
- OpenCode を選んでいないときの `opencode.json` の `model` を外すかは、別に決める。外すと、OpenCode を選んだときのファイルと内容が分かれる。
- プロダクトリポジトリ向けの親の検証（`{ id, repo }`）は、`--parent-validations` の対象にしていない。手で書く。

### 5.7. 統合の後の確かめ（2026-12-31）

- 一時フォルダで、claude を選んだ対話の `init` を流した。全 provider の設定（53 ファイル）が置かれ、割り当てと起動の script は claude だけだった。`brief` は実行の設定の注意を出さない。
- `exec-defaults.yaml` を手で直した後に `config scaffold --provider codex` を流すと、手直しとコメントを残したまま codex が足された。`exec validate` も通った。
- `specdojo-cli` の手元の `develop` に取り込んだ。skill の文案の反映は、利用者の承認を待つ。

- 2026-12-31 に indie の承認を得て、導入の skill の文案を反映し、配布する `opencode.json` から既定の `model` を外した。直接起動したときのモデルは、その人の設定が使われる。CHANGELOG の「変更」の文案のうち、既定の `model` を確かめるよう求める文は不要になった。

## 6. 関連ドキュメント

- [[prj-0001:pjr-mz88-init-exec-default-scope|PJR-MZ88 init の実行の設定の範囲]]: 根拠の決定。
- [[prj-0001:pjr-zkh1-init-attach-scripts|PJR-ZKH1 attach の起動 script]]: `orch:` の script を足した先行の項目。
- [[specdojo:exec-config-guide|exec設定ガイド]]: 自動で選ぶ provider と、足す手順。
- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]: `init`・`config scaffold`・`doctor`・`update`。
- [[specdojo:quick-start-guide|クイックスタートガイド]]: 初期設定の手順。
