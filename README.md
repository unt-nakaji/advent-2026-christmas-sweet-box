# 私の考えたさいきょうのお菓子BOX

好きなお菓子を25個詰め合わせ、URLで贈れるアドベントカレンダー。仕様は `../christmas-sweet-box-spec.md` を参照。

## セットアップ

```bash
npm install
npm run dev
```

## コマンド

| コマンド             | 内容                    |
| -------------------- | ----------------------- |
| `npm run dev`        | 開発サーバー            |
| `npm run build`      | 型チェック + 本番ビルド |
| `npm run preview`    | ビルド結果の確認        |
| `npm test`           | テスト（Vitest）        |
| `npm run test:watch` | テスト（監視モード）    |
| `npm run typecheck`  | 型チェック              |
| `npm run lint`       | Lint（Oxlint）          |
| `npm run format`     | 整形（Prettier）        |

`@/` は `src/` のエイリアス。
