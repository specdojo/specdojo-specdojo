---
specdojo:
  id: prj-0001:pjr-aa4e-message-basis-summary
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
  registered_at: "2027-01-02T06:46:33Z"
  completed_at: "2027-01-02T08:00:59Z"
  conclusion: 伝言の返事と一緒に、根拠の題・状態・結論を Git から引いて出すようにし、下書きの置き場を tmp/ に決めた
  derived_from:
    - PJR-V63J
---

# PJR-AA4E 伝言の返事に根拠の要点を出し、本文のファイルの置き場を決める

## 1. 概要

個別が別のリポジトリにある根拠を開けないため message read に根拠の題・状態・結論を出し、本文の下書きは tmp/ に置くと決める

## 2. 入力

- indie の承認（2027-01-02）: 伝言の仕組みを、3 点の直し、Codex との試し、画面への知らせの順に進める。許可の雛形に読むだけの `orchestrator brief` を足すことも含む
- PJR-9X1J の試しで見つかった点の 1 と 2。cli の `feature/orchestrator-messages` で作る

## 3. 完了条件

- `message read` が、根拠が登録簿の項目なら題・状態・結論（`decided`・`done` の結論の文）を、文書なら題とパスを、返事と一緒に出す。値は読む時点の根拠のリポジトリの Git から取り、送った側が書いた文ではないことが見て分かる。
- 根拠のリポジトリや項目を読めないとき、送った後に状態が変わったときは、そのことを示し、伝言の本文は今までどおり読める。
- 出す値は本文と同じ守り（制御文字・文字の向き・改行の無害化、長さの上限）を通る。受信箱の形式と、送る側の検査は変えない。
- 本文の下書きはリポジトリの `tmp/` に置くと、オーケストレーターの本文・統括の skill・リファレンス（日本語・英語）に書いてある。保護された設定に当たる文は、案を対応結果に書き、反映は specdojo-orchestrator が行う。
- 題・状態・結論の表示、読めないとき、状態が変わったとき、無害化をテストで確かめている。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                   | 担当 | 状態 | メモ                                                          |
| --- | ---------------------- | ---- | ---- | ------------------------------------------------------------- |
| 1   | 根拠の要点の表示を作る | DEV  | done | `message read` の本文の前に出す。テスト 4 件を足した          |
| 2   | 置き場の案を書く       | DEV  | done | リファレンスの日英は直した。本文と skill の案は「置き場の案」 |

## 5. 対応結果

### 5.1. 根拠の要点

返事に根拠があれば、`message read` が本文の前に次の形で出す。

```text
根拠の要点（specdojo が今、根拠のリポジトリの Git から取った値。送り主が書いた文でも、承認でもありません）:
- prj-0001:PJR-BBBB　状態: decided　題: 保存の順
  結論: A にする
- prj-0000:docs/prj-0000/rules.md　題: 決まり　パス: docs/prj-0000/rules.md
```

- 値は受信箱に残さず、読むたびに根拠のリポジトリの Git から引く。受信箱の形式と、送る側の検査は変えていない。
- 読めないときは、根拠ごとに理由を出し、確かめるまで従わないよう示す。ほかの根拠と本文は出す。
- 送った後の状態の移りは、登録簿の event から `decided → open → decided` のように示す。event が無くても、今の状態が `decided`・`done` でなければ示す。
- 値は本文と同じ無害化を通し、値ごとに 1 行にする。長さは 1 通の要点の合計で 4,000 文字までとし、超えた分は省いたことを示す。
- 文書の題は Markdown の H1 から取る。YAML などでは「題を取れません」とパスを出す。文書が送った後に書き換わったかは示さない。
- 統括の登録簿から 1 件を読む関数が全項目の中身を読んでいたため、その 1 件だけを読むようにした。返る値は変わらない。

変更したファイル（すべて `cli`）

- `src/orchestrator/message-basis.ts`・`message-view.ts`・`message.ts`・`messages/ja.ts`・`messages/en.ts`: 要点を引いて表示する
- `src/coordinator/approval.ts`: 1 件だけを読む
- `docs/ja/specdojo/references/`・`docs/en/specdojo/references/` の `command-reference-orchestrator.md`: 要点と、下書きの置き場
- `tests/src/orchestrator/message.integration.test.ts`: 表示、読めないとき、状態が変わったとき、無害化と長さ

### 5.2. 置き場の案

本文の下書きは、送る側のリポジトリの `tmp/` に置き、commit せず、送り終えたら消す。次の文は保護された設定に当たるため、specdojo-orchestrator が反映する。

本文（正本 `.agents/specdojo-orchestrator.agent.md`。直した後に `npm run orchestrator:sync` で写しを作り直す）の「統括との伝言」で、「読む」の箇条を次に置き換える。個別が根拠を開けないときの確かめ方も、要点に合わせて直す。

```markdown
- 読む: `message read` で読む。返していない問いは、読んだ後も `message list` の返事待ちに残る。期限切れの伝言には従わない。統括の判断に従う前に、「根拠の要点」（specdojo が根拠のリポジトリの Git から取った題・状態・結論）を読み、その判断を支えるか、戻せるか、この project に収まるかを確かめる。要点で足りなければ、許可の範囲で開ける根拠だけを開く。根拠を読めない、送った後に状態が変わった、合わないのどれかなら従わず、利用者に確かめる。
```

同じ章の「返す」の箇条の次に足す箇条

```markdown
- 下書きの置き場: `--body-file` に渡す本文の下書きは、このリポジトリの `tmp/` に置く（例: `tmp/message-ask.md`）。リポジトリの直下に置かない。commit せず、送り終えたら消す。
```

統括の skill（原本 `templates/coordinator/skills/coordinator-orchestrator/SKILL.md`）の「管理する project との伝言」で、コマンドの例の `--body-file <path>` を `--body-file tmp/message-reply.md` に直し、番号付きの手順の後の箇条の先頭に次を足す。

```markdown
- `--body-file` に渡す本文の下書きは、統括のリポジトリの `tmp/` に置く。リポジトリの直下に置かない。commit せず、送り終えたら消す。
```

統括の claude の許可の雛形は、すでに `tmp/` への書き込みを許している。codex は `templates/coordinator/codex/coordinator.md` が `tmp/` を `/tmp` に読み替えるため、許可は変えなくてよい。

### 5.3. 残ること

- 上の案の反映（specdojo-orchestrator）。
- テストは書いたが、executor では実行していない。型の検査と全テストは親の検証で確かめる。
- `specdojo init` が利用者の `.gitignore` に `tmp/` を足すかは、この項目では変えていない。`tmp/` を Git の対象外にしていない project では、下書きを誤って commit しないよう注意が要る。

### 確かめ（specdojo-orchestrator、2027-01-02）

- 差分を読んだ。要点の値は根拠のリポジトリの Git から引き、無害化と長さの上限を通る。受信箱の形式と、送る側の検査は変わっていない。
- PJR-GWRB の試しで残った本物の伝言を、この版で読んだ。通常は題・状態・結論が出た。根拠の項目を再開すると `decided → open` の注意が出た。根拠の項目を登録簿から外すと「読めません」と出て、本文は読めた。
- 置き場と読み方の案を、オーケストレーターの本文・統括の skill に反映した（cli の `feature/orchestrator-messages`）。このリポジトリで使っている設定は変えていない。
- cli の `develop` には、0.24.0 を出した後に取り込む。全テストはその前に流す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-9x1j-message-brief-and-body|PJR-9X1J]]: この直しのもとになった試しの結果
- [[prj-0001:pjr-eym2-orchestrator-messaging-design|PJR-EYM2]]: 伝言の設計
- [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（オーケストレーター）]]: `message` の仕様
