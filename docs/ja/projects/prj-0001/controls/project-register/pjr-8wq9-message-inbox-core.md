---
specdojo:
  id: prj-0001:pjr-8wq9-message-inbox-core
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
  registered_at: "2027-01-02T04:25:33Z"
  completed_at: "2027-01-02T04:51:09Z"
  conclusion: 統括のリポジトリに置く受信箱・宛先の決め方・既定で切った設定を作った
  derived_from:
    - PJR-V63J
---

# PJR-8WQ9 伝言の受信箱・宛先・設定の部品を作る

## 1. 概要

統括のリポジトリの Git の共通ディレクトリに置く受信箱の読み書きと、宛先の決め方、設定 coordinator.messages を作る

## 2. 入力

- 設計: PJR-EYM2 の対応結果（5.1〜5.13）と、決定 PJR-7T8H・PJR-69MN の 7。PJR-EYM2 の「indie が決めること」は、お勧めのとおり承認された
- 対象は cli だけ。0.25.0 向けなので、0.24.0 の CHANGELOG には混ぜない（CHANGELOG は develop へ取り込むときに書く）

## 3. 完了条件

- 設定 `coordinator.messages.enabled`（既定 `false`）が schema と型にあり、書かない project の動きは変わらない。
- 受信箱の置き場・形式・権限（`0700`・`0600`）・版の扱いが設計の 5.3 のとおりで、本文を後から書き換える関数が無い。
- 宛先は設計の 5.4 のとおり、統括の `manages` と個別の `coordinated_by` の両方がそろうときだけ決まる。同じ ID の別のリポジトリを取り違えない。個別どうしには送れない。
- 結合テストで、作業ツリー 2 つ・リポジトリ 2 つ・同時の書き込み（同じ通し番号を 2 者が取る）・書きかけの JSON・知らない版を確かめている。
- コマンドはまだ足さない。コマンドリファレンスの設定の章（日本語・英語）に「試験的」と書いてある。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業             | 担当 | 状態 | メモ                                                                                        |
| --- | ---------------- | ---- | ---- | ------------------------------------------------------------------------------------------- |
| 1   | 部品と設定を作る | DEV  | done | `cli:src/orchestrator/message-inbox.ts`・`message-address.ts` と設定 `coordinator.messages` |
| 2   | 結合テストを書く | DEV  | done | `cli:tests/src/orchestrator/message-inbox.integration.test.ts`                              |

## 5. 対応結果

### 5.1. 作ったもの

- 設定: `coordinator.messages.enabled`（既定 `false`）を型・読み込みの検査・schema に足した。設定リファレンス（日本語・英語）に「試験的」と書き、データモデルの `bdd-project-config.yaml` にも 1 文足した。
- 受信箱（`cli:src/orchestrator/message-inbox.ts`）: 件を始める・足す・読む・既読・閉じる・見た時刻の関数。置き場・形式・権限・版は PJR-EYM2 の 5.3 のとおりで、伝言を書き換える関数は無い。
- 宛先（`cli:src/orchestrator/message-address.ts`）: 自分の役割・ラベル・受信箱と、宛先を、両側の宣言から決める。
- コマンドは足していない。今のコマンドからこの 2 つの部品は呼ばれない。CHANGELOG にも書いていない。

### 5.2. 設計に無く、この作業で決めた点

- _ASSUMPTION_: `coordinator` と `coordinated_by` の両方を持つ project は、どちらの役割で送るかを決められないため、伝言を断る。
- _ASSUMPTION_: `manages` のラベルが `coordinator` だと統括自身と区別できないため、伝言を断る。設定の読み込みは今までどおり通る。
- 書きかけの伝言か、知らない版の伝言がある件には追記しない。往復の数や二重の返事を確かめられないためである。書きかけは短く待って読み直し、それでも読めなければ後に回す。壊れたまま残ったときは、新しい件を始める。
- 1 つの件は統括と 1 つの個別のもので、別の個別は追記できない。

### 5.3. 確かめ

- 対象のテスト（受信箱・宛先の単体と結合、設定、schema）と、テストを含む型の検査が通った。作業ツリー 2 つ・同じ ID の project を持つリポジトリ 2 つ・2 つのプロセスの同時の追記・書きかけの JSON・知らない版を含む。全テストは親の検証で確かめる。
- hard link の使えない場所の動きは、失敗を差し替えたテストで確かめた。

### 5.4. 残り

- ホストとコンテナの間の mount での hard link と排他の作成は、実機で確かめていない。この run の作業ツリーと一時ディレクトリはコンテナの中のファイルシステムにあるためである。統括のリポジトリの `.git` で、人かオーケストレーターが試す。
- 本文の長さ・往復の上限・期限・返事が 1 つであることは、次のコマンドの作業で `appendMessage` に渡す関数で検査する。
- `prune` と、30 日の保存も次の作業に残した。

### 確かめ（specdojo-orchestrator、2027-01-02）

- 実装を全部読み、PJR-EYM2 の 5.3・5.4 と合うことを確かめた。今のコマンドからは呼ばれず、動きは変わらない。
- 守りを 1 つずつ外した。同じ番号の上書き防止、同じ ID の別リポジトリの区別、切のときの拒否、両側の宣言の確認、知らない版への追記の拒否、権限、別の個別の追記の拒否の 7 つとも、テストが落ちた。
- ホストと共有するフォルダ（コンテナの中から）で、4 つのプロセスが同じ件に 15 件ずつ書いた。61 件の通し番号に抜けも重複も無く、権限も 0700・0600 になった。ホストとコンテナから同時に書く試しは、していない。
- 設計に無い 2 つの仮定（統括と個別を兼ねる project と、`coordinator` という別名は断る）は、安全な側なので、そのまま使う。

## 6. 関連ドキュメント

- [[prj-0001:pjr-eym2-orchestrator-messaging-design|PJR-EYM2]]: 伝言の仕組みの設計
- [[prj-0001:pjr-7t8h-coordinator-mediated-dialogue|PJR-7T8H]]: 伝言の仕組みを作る決定
- [[prj-0001:pjr-69mn-data-model-and-follow-up-decisions|PJR-69MN]]: 0.25.0 の試験的な機能として始める決定
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]: `coordinator.messages` の説明
