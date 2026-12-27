---
specdojo:
  id: prj-0001:pjr-0vmb-devcontainer-guide-first-run-gaps
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T14:02:33Z"
  completed_at: "2026-12-27T16:27:00Z"
  conclusion: 環境の準備ガイドに、lock ファイル・開発サーバーのポート・新しいサイトの package.json の扱いを書いた
  commit_type: docs
  commit_scope: guides
---

# PJR-0VMB Dev Container のガイドに、導入の後でつまずく 4 点を書く

## 1. 概要

lock ファイルの扱い、公開するポートの足し方、コンテナの時刻、新しいサイトの土台の作り方を、Dev Container の準備と運用のガイドに書く

## 2. 入力

- 由来: prj-0002:PJR-TNN6 の Windows（WSL・Dev Container）での確かめで見つけた（2026-12-27、specdojo 0.22.0）。利用者（indie）が起票を承認した
- lock ファイル: コンテナを作った後に .devcontainer/devcontainer-lock.json が未 commit で残った。配布の文書と .gitignore に説明が無い。Dev Container CLI が Features の版を固定するために作るファイルと見ている
- ポート: 作られる devcontainer.json の appPort は 5173 だけ。Astro の既定の 4321 はホストのブラウザで開けず、npm run dev -- --host --port 5173 で開けた
- 時刻: コンテナの中で起票したときの画面の表示は 11:59 AM、記録は 2026-12-27T11:59:33Z で一致し、コンテナの時刻の帯は UTC だった（日本時間では 20:59）。日本時間の 0 時から 9 時に「今日」を期限にすると前の日になるおそれがあるが、ずれた例は見ていない
- 土台: package.json は保護されていて executor が作れないため、新しいサイトの土台作りは exec run だけでは終わらない。オーケストレーターが package.json を先に用意し、残りを exec run に任せて通した
- 仕分け（2026-12-27、specdojo-orchestrator）: 優先度の案は medium（今は medium）。理由: 0.22.1 に入れる。文書だけの直しで、導入の直後のつまずきを減らす

## 3. 完了条件

- `.devcontainer/devcontainer-lock.json` が何のファイルかを Dev Container の公式の資料で確かめ、commit するかどうかを書く。
- プロダクトの開発サーバーを Dev Container の外のブラウザで見る方法を書く。公開済みの 5173 番を使う方法と、`devcontainer.json` に別のポートを足す方法を載せ、足した後に出る差分の扱いにも触れる。
- コンテナの時刻の帯と、登録簿の日付への影響を実際に確かめ、結果を対応結果に書く。日付がずれる場合は、ガイドには書かずに対処の案を対応結果に書き、判断を仰ぐ。
- `package.json` が保護されていることと、新しいサイトを作るときの分担（オーケストレーターが先に用意し、残りを `exec run` に任せる）を書く。
- 書く場所は、環境の準備ガイドなど既にある文書から選び、同じ説明を重ねない。
- 日本語と英語の文書をそろえる。全件の lint は親の検証で確かめる。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。

## 4. 作業内容

| No  | 作業                                        | 担当 | 状態 | メモ                                                                    |
| --- | ------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------- |
| 1   | lock ファイル・ポート・時刻の動きを確かめる | DEV  | done | 公式の資料・雛形・コード・`date` で確かめた。コンテナの起動はしていない |
| 2   | ガイドの日本語と英語を直す                  | DEV  | done | 時刻はガイドに書かない（対応結果を参照）                                |
| 3   | 検査を流し、対応結果にまとめる              | DEV  | done | 全件の lint は親の検証で確かめる                                        |

## 5. 対応結果

### 5.1. 実施内容

[[specdojo:environment-setup-guide|環境の準備ガイド]] の日本語と英語に「コンテナを作った後の扱い」の節を足し、次を書いた（`cli` リポジトリの `docs/ja/`・`docs/en/`）。「つまずきやすい所」は次の節へ番号を送った。

- `devcontainer-lock.json` を commit すること。
- 5173 番を使う方法、`appPort` にポートを足す方法、足した後の `update`・`doctor` の差分の扱い。
- 新しいサイトでは `package.json` を先に用意し、残りを `exec run` に任せること。

### 5.2. 確かめた根拠

- lock ファイル: Dev Container の仕様（<https://github.com/devcontainers/spec/blob/main/docs/specs/devcontainer-lockfile.md>）は、Features ごとの版・取得先・チェックサムを記録し、ビルドの再現性を上げるためのファイルとしている。CLI の変更履歴では 0.87.0 から `build`・`up` が既定で作る。commit すべきとの明文は、仕様と containers.dev の Dependabot の案内には見つからなかった。commit するという記載は、版を固定する目的に基づく本項目の推奨である。
- ポート: 配布する `devcontainer.json` の `appPort` は `[5173]`。4321 が開けず `--host --port 5173` で開けたことは入力の観察による。`appPort` に足す方法は、コンテナを起動して確かめていない。

### 5.3. 時刻の帯と登録簿の日付（判断が必要）

確かめた結果、日付はずれる。完了条件に従い、ガイドには書いていない。

- 作られる `devcontainer.json` は `TZ` を指定せず、コンテナの帯は UTC（入力の観察）。記録する日時は `Z` 付きの UTC で、値そのものは正しい。
- 一覧の「登録日」「完了日」は `run.register_date_timezone`（既定 `UTC`）で暦日にする。`init` はこの値を書かないため、日本の利用者が 0:00〜8:59 に起票・完了すると前の日になる。これはコンテナの帯に依らず、ホストで実行しても同じ。
- コンテナの中で `date` から「今日」を作ると前の日になる。2026-12-28 01:00 JST の時点で、`TZ=UTC date` は 2026-12-27、`TZ=Asia/Tokyo date` は 2026-12-28 だった。
- 登録簿のコマンドを UTC のコンテナで実行した確認はしていない。上の 2 点目は `cli:src/register/date.ts` などのコードと設定の参照による。

対処の案:

| 案  | 内容                                                                          | 効き目と注意                                                   |
| --- | ----------------------------------------------------------------------------- | -------------------------------------------------------------- |
| A   | `init` が利用者の帯を聞くか、ホストから取って `register_date_timezone` に書く | 登録日・完了日が直る。コンテナの `date` は UTC のまま          |
| B   | 作る `devcontainer.json` の `containerEnv` に `TZ` を入れる                   | `date` の「今日」が直る。登録日・完了日は直らない              |
| C   | A と B の両方                                                                 | 両方直る。既存のリポジトリには移行のお知らせか手順の案内が要る |

推奨は C。帯は `init` で 1 回決め、`register_date_timezone` と `TZ` の両方に使う。実装は別の項目にする。

### 5.4. CHANGELOG に書く事項

- 区分: 型と文書
- 文案: 環境の準備ガイドに、Dev Container を作った後の扱い（`devcontainer-lock.json` の commit、開発サーバーのポート、新しいサイトの `package.json` の先行準備）を追加しました。

### 5.5. 残課題

- 時刻の帯の対処の案（A〜C）の判断。

## 6. 関連ドキュメント

- [[specdojo:environment-setup-guide|環境の準備ガイド]]
- [[specdojo:exec-config-guide|exec設定ガイド]]
- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]
