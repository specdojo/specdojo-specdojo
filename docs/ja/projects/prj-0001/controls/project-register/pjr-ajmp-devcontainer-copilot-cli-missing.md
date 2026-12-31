---
specdojo:
  id: prj-0001:pjr-ajmp-devcontainer-copilot-cli-missing
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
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

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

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

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
