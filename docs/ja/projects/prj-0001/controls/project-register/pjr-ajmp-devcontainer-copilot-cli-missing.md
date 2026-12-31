---
specdojo:
  id: prj-0001:pjr-ajmp-devcontainer-copilot-cli-missing
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: review
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-31T11:53:15Z"
---

# PJR-AJMP init --devcontainer で copilot を選んでも、Copilot CLI がコンテナに入らない

## 1. 課題内容

起動用の orch:copilot は置かれるのに、コンテナには VS Code の拡張だけが入り CLI が無いため起動できない。サインインの保存先も無い

## 2. 入力

- indie の指摘（2026-12-31）。0.23.3 で minimal・recommended・full の 3 つの preset を試し、どれでも入らないことを確かめた。minimal では拡張も入らない
- 0.23.4 に入れる。土台は v0.23.3 の hotfix/0.23.4。場所は cli の src/devcontainer/scaffold.ts（「copilot は拡張だけを持ち、mount も post-create の手順も無い」とある）と templates/devcontainer
- 導入の方法の候補: npm の @github/copilot、または Dev Container の feature ghcr.io/devcontainers/features/copilot-cli。このリポジトリ自身のコンテナは feature を使い、`COPILOT_HOME` と volume でサインインを残している

## 3. 影響範囲

| 観点         | 影響                                                                                                    |
| ------------ | ------------------------------------------------------------------------------------------------------- |
| スコープ     | cli の Dev Container の生成、provider を足すコマンドの案内、`update` の比較、日英のガイドとリファレンス |
| スケジュール | 0.23.4 に入れる                                                                                         |
| コスト       | 追加の費用は無い                                                                                        |
| 品質         | copilot を選んでも起動できない不具合を直す。copilot を選んでいない生成物は変わらない                    |
| 関係者       | Dev Container で Copilot CLI を使う利用者                                                               |

## 4. 対応方針

次を満たしたら完了とする。

- `init --devcontainer` と `devcontainer scaffold` で copilot を選ぶと、3 つの preset のどれでも、作ったコンテナで `copilot` を起動できる設定になる。ほかの provider と組み合わせた場合も同じ。
- 導入に失敗しても、ほかの provider と同じ扱いで、コンテナの作成を止めずに後から入れる方法を示す。
- サインインの情報が、コンテナを作り直しても残る。ほかの provider と同じ形の volume を使い、持ち主も調整する。
- `doctor` が、copilot の CLI が無いときの導入のコマンドを、ほかの provider と同じように示す。
- すでに `.devcontainer/` があるリポジトリに後から provider を足したときは、コンテナの設定が変わっていないことと、反映する方法を案内する。今は「変更していません」とだけ出る。勝手に上書きはしない。
- copilot を選んでいないリポジトリの生成物は、1 文字も変わらない。
- 新しい機能は足さない。変えるのは、この不具合に要る範囲だけにする。
- 直した動きの単体テストと、生成物の結合テストがある。全件のテストと lint は親の検証で確かめる。実際のコンテナの作成は executor が試さず、確かめる手順を対応結果に書く。
- 環境の準備のガイドとリファレンスを、日本語版と英語版の両方で直す。保護された設定と `CHANGELOG.md` は変えず、文案を対応結果に書く。
- executor が流していないコマンドは、報告の `validations` に載せない。リポジトリ全体を調べる history-links の検査は流さない。

## 5. 対応結果

### 5.1. 実施内容

- copilot を選ぶと、preset とほかの provider の組み合わせによらず、`post-create.sh` が npm の `@github/copilot` を入れる。失敗しても作成は続き、後から入れるコマンドを警告に示す。
- サインインの保存先として `/home/node/.copilot` に volume `<repository>-specdojo-copilot` を置き、`COPILOT_HOME` で指す。持ち主はほかの provider と同じく `prepare-agent-dirs.sh` が調整する。
- 導入は feature でなく npm にした。`doctor` と公式の手順が示すパッケージと同じで、失敗したときに作成を止めずに済むため。公式の前提の Node.js 22 以降は、ベースイメージが満たす。
- `doctor` は、copilot の CLI が無いときの `npm install -g @github/copilot` をすでに示していた。実装は変えず、確かめるテストを足した。
- `.devcontainer/` があり、その `devcontainer.json` に指定した provider の設定が無いとき、変えていないことと作り直す手順を示す。`init`・`config scaffold --provider`・`devcontainer scaffold` の 3 つの入口で同じ文を出す。上書きはしない。
- `update` は、copilot を mount でも見分ける。0.23.3 以前の `recommended`・`full` の写しには、CLI と volume を足す差分を出す。`minimal` の写しは copilot を選んだ跡が無いため見分けられず、作り直しで反映する。
- 環境の準備のガイドと、導入と設定のコマンドリファレンスを、日英の両方で直した。

### 5.2. 確認結果

- 単体テストと結合テストを足した。3 つの preset、ほかの provider との組み合わせ、導入の成功と失敗、選ばないときの生成物、既存の環境への案内、前の版からの差分を対象にする。
- executor はテストを流していない。全件のテスト・型・lint は親の検証で確かめる。
- 実際のコンテナの作成と、サインインが残ることは確かめていない。次の節の手順で人が確かめる。

### 5.3. 実際のコンテナで確かめる手順

1. `package.json` のある一時リポジトリに直した版を入れ、`npx specdojo init --yes --provider claude,copilot --devcontainer --devcontainer-preset minimal` を流す。`recommended` と `full` は別の一時リポジトリで行う。
2. `devcontainer up --workspace-folder .` でコンテナを作り、中の端末で `copilot --version` と `npx specdojo doctor` を流す。
3. `ls -ld ~/.copilot` の持ち主が `node` であることを確かめ、`copilot` を起動して `/login` でサインインする。
4. `devcontainer up --workspace-folder . --remove-existing-container` で作り直し、`npm run orch:copilot` がサインインを求めずに起動することを確かめる。
5. claude だけで作った別のリポジトリで `npx specdojo init --yes --provider copilot --devcontainer` を流し、案内が出て `git diff -- .devcontainer` が空であることを確かめる。

### 5.4. `CHANGELOG.md` の文案

`CHANGELOG.md` は変えていない。0.23.4 の節に次を入れる。保護された設定の変更は要らない。

移行の注意:

> - 0.23.3 以前に Copilot を選んで作った Dev Container には、Copilot CLI とサインインの保存先がありません。環境準備ガイドの「provider を後から足す」の手順で `.devcontainer/` を作り直し、コンテナをリビルドしてください（PJR-AJMP）。

不具合修正:

> - `init --devcontainer` と `devcontainer scaffold` で Copilot を選んでも、Copilot CLI がコンテナに入らない問題を直しました。サインインの情報は volume に置くため、コンテナを作り直しても残ります（PJR-AJMP）。
> - すでに `.devcontainer/` があるリポジトリで provider を足したとき、コンテナの設定が変わっていないことと、反映する手順を示すようにしました（PJR-AJMP）。

### 5.5. 申し送り

- `opencode` の導入は、失敗すると `post-create.sh` を止める。copilot より先に選ぶと、copilot の導入まで進まない。copilot を選んでいない生成物を変えない条件のため、直していない。直すなら別の項目で扱う。

### 5.6. 統合の後の確かめ（2026-12-31）

- 3 つの preset と、copilot だけ・claude と copilot の組み合わせの 6 通りで、CLI の導入・サインインの保存先・持ち主の調整がそろい、`post-create.sh` の文法も正しかった。
- copilot を選ばない生成物は、置き場の名前を除いて 0.23.3 と同じだった。
- 既存の `.devcontainer/` に後から足すと、変えていないことと反映する手順が出た。
- 実際のコンテナでの起動と、サインインが残ることは、人の確かめを待つ。

## 6. 関連ドキュメント

- [[specdojo:environment-setup-guide]]
- [[specdojo:command-reference-setup]]
