---
specdojo:
  id: prj-0001:pjr-km0z-provider-add-not-merged
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-31T11:45:19Z"
  completed_at: "2026-12-31T13:30:49Z"
  conclusion: init --exec で後から選んだ provider の agent と起動の設定を、手直しを残したまま足すようにした（hotfix/0.23.4）
---

# PJR-KM0Z init --exec で後から足した provider が、名簿と実行の設定に入らない

## 1. 課題内容

成功と表示され codex-executor などを使うよう案内されるが、名簿と実行の設定に何も足されず、その agent は使えない

## 2. 入力

- 0.23.4 に入れる。土台は v0.23.3 の hotfix/0.23.4
- npm の 0.23.3 で、claude で init --exec した後に codex を足して確かめた。0.24.0 の PJR-CFMZ（feature/init-exec-b）は config scaffold --provider で追記する形に作り直している。考え方は参考にしてよいが、新しい設定のキーやオプションは持ち込まない

## 3. 影響範囲

| 観点         | 影響                                                                        |
| ------------ | --------------------------------------------------------------------------- |
| スコープ     | `init --exec` の流し直しだけ。新しい設定のキーとオプションは無い            |
| スケジュール | 0.23.4 に入れる                                                             |
| コスト       | 0.24.0 の PJR-CFMZ と同じ箇所を直すため、develop への取り込みで統合が要る   |
| 品質         | 後から足した provider の agent が使えるようになる                           |
| 関係者       | 1 つの provider で `init --exec` を済ませ、後から別の provider を足す利用者 |

## 4. 対応方針

次を満たしたら完了とする。

- `init --exec --provider <name>` を 2 回目に流すと、その provider の agent・別名・起動の設定が、すでにある名簿と実行の設定に足される。同じ名前のものがあれば変えない。
- 利用者が直した内容・コメント・順序を消さない。難しさごとの割り当て（`routing`）は変えず、足した agent に割り当てる方法を案内する。
- YAML を読めない、または足せないときは、書かずに理由と手で足す方法を示し、成功と表示しない。
- `--dry-run` で、足すものが分かる。
- 新しい機能は足さない。変えるのは、この不具合に要る範囲だけにする。
- 直した動きの単体テストがある。全件のテストと lint は親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。リポジトリ全体を調べる history-links の検査は流さない。
- 利用者に見える説明が変わるときは、日本語版と英語版の両方を直す。保護された設定と `CHANGELOG.md` は変えず、文案を個票の対応結果に書く。

## 5. 対応結果

### 5.1. 解決内容

原因は、`init` が名簿と実行の設定を「すでにあるファイル」として丸ごと飛ばし、案内だけを選んだ provider の雛形から作っていたこと。

- すでにある 2 つのファイルに、選んだ provider の足りない agent・別名・起動の設定（`providers`）だけを名前で比べて足す。コメント・順序・手直しを残すため、書き直さずに行を差し込み、読み直した値が期待と一致するときだけ書く。置き場は設定の `agent_members_path` と `run.exec_defaults` に従う。
- `routing` は変えず、足した agent を割り当てる書き方を表示する。最後の案内には、足した後の名簿で起動できる agent だけを示す。
- YAML を読めない、または足せない書き方のときは、`init` がほかのファイルも含めて何も書く前に、理由と手で足す YAML を示して終了コード 1 で止まる。
- `--dry-run` は、足す agent・別名・provider の名前を示す。
- クイックスタートガイドとコマンドリファレンス（setup）の日本語版と英語版を直し、英語版の `source_hash` を合わせた。コマンドリファレンスの値は、この変更の前から古かった（Copilot の直しのとき。日英の文は両方直っている）。

### 5.2. 確認結果

- ビルドと、変更したファイルの Prettier の検査は通った。
- 単体テスト `init-exec-add-provider.test.ts` と `yaml-additions.test.ts` を足した。executor は流しておらず、結果は親の検証で確かめる。
- 実物の CLI を別のリポジトリで流す確認は、executor の権限で実行できず、していない。

### 5.3. 申し送り

- 名前で比べるため、利用者が名簿から消した agent は、同じ provider で `init --exec` を流し直すと戻る。使わない agent は、消さずに `disabled: true` にすると変わらない。
- `--provider` を省いた `init --yes --exec` は既定の codex を選ぶため、codex の agent も足される。
- develop の PJR-CFMZ は、同じ名前の `src/shared/yaml-additions.ts` とそのテストを持つ。こちらは、最後の項目に続く字下げしたコメントの後に差し込む点が違う。取り込むときは、この違いを残して develop の `exec-settings.ts` にそろえる。
- `CHANGELOG.md` の「不具合修正」の文案: 「`init --exec --provider <name>` を後から別の provider で流しても、agent の名簿と実行の設定に何も足されず、案内された agent を使えない問題を直しました。足りない agent・別名・起動の設定だけを足し、手直しとコメント、難しさごとの割り当て（`routing`）は変えません。足せないときは、何も書かずに手で足す内容を示して止まります。0.23.3 以前で足せていなかったリポジトリは、同じコマンドを流し直してください（PJR-KM0Z）。」

## 6. 関連ドキュメント

- [[specdojo:quick-start-guide|クイックスタートガイド]]
- [[specdojo:command-reference-setup|コマンドリファレンス（setup）]]
