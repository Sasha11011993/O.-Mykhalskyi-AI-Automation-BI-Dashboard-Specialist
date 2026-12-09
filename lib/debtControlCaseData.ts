// Auto-generated sanitized snapshot of the 7-workflow (130-node) Debit Control n8n ecosystem.
// Zero PII, zero secrets, zero internal model codenames.
import type { CaseSceneDescriptor } from './caseStudioTypes';
import type { N8nRawWorkflow } from './n8nWorkflowEngine';

export const DEBT_CONTROL_MEDIA_MAP: Record<string, string> = {
  "dc-ui-mini-app": "/assets/cases/debt-control/mini-app-bi.jpg",
  "dc-ui-voice-agent": "/assets/cases/debt-control/voice-ai-agent.jpg"
};

export const DEBT_CONTROL_WORKFLOWS: Record<string, N8nRawWorkflow> = {
  "dc-wf-ai-agent": {
    "name": "Дебет Контроль — AI-агент (Голос + Чат у Telegram)",
    "active": true,
    "nodes": [
      {
        "id": "92140100-fd34-47b1-89e0-15fc6cceca6d",
        "name": "Вхідне повідомлення Telegram",
        "type": "n8n-nodes-base.telegramTrigger",
        "position": [
          0,
          416
        ],
        "disabled": false
      },
      {
        "id": "24270ee7-10b9-4135-a1bf-999933be1bf6",
        "name": "Перевірити доступ і тип повідомлення",
        "type": "n8n-nodes-base.code",
        "position": [
          224,
          416
        ],
        "disabled": false
      },
      {
        "id": "if-cb-101",
        "name": "Це callback_query?",
        "type": "n8n-nodes-base.if",
        "position": [
          448,
          416
        ],
        "disabled": false
      },
      {
        "id": "tg-ans-cb-102",
        "name": "Відповісти на Callback (Telegram)",
        "type": "n8n-nodes-base.telegram",
        "position": [
          2016,
          -304
        ],
        "disabled": false
      },
      {
        "id": "cb-handler-103",
        "name": "Обробити Callback дію",
        "type": "n8n-nodes-base.code",
        "position": [
          2240,
          -304
        ],
        "disabled": false
      },
      {
        "id": "cb-switch-104",
        "name": "Тип Callback дії",
        "type": "n8n-nodes-base.switch",
        "position": [
          2464,
          -336
        ],
        "disabled": false
      },
      {
        "id": "cb-sheets-write-105",
        "name": "Записати підтверджену дію в Sheets",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          5616,
          -288
        ],
        "disabled": false
      },
      {
        "id": "fd60e763-c051-4b94-9d0c-af237ad527bd",
        "name": "Показати «Обробляю...»",
        "type": "n8n-nodes-base.telegram",
        "position": [
          672,
          816
        ],
        "disabled": false
      },
      {
        "id": "6049f880-ae49-4aaa-9d3e-8f960d4950d6",
        "name": "Індикатор «друкує...»",
        "type": "n8n-nodes-base.telegram",
        "position": [
          896,
          816
        ],
        "disabled": false
      },
      {
        "id": "91d0ca89-0ca6-4aef-8bd6-26e12ca346fc",
        "name": "Це документ (.xls)?",
        "type": "n8n-nodes-base.if",
        "position": [
          1120,
          816
        ],
        "disabled": false
      },
      {
        "id": "de8e5085-cbc3-4eaa-b68e-bc2ea0c62053",
        "name": "Перевірити .xls документ",
        "type": "n8n-nodes-base.code",
        "position": [
          3360,
          432
        ],
        "disabled": false
      },
      {
        "id": "96c5178d-170e-4897-98fa-b1cda0c03d46",
        "name": "Файл .xls коректний?",
        "type": "n8n-nodes-base.if",
        "position": [
          3584,
          432
        ],
        "disabled": false
      },
      {
        "id": "eaab0a8f-2994-4e51-abe4-1733f538ef7b",
        "name": "Завантажити .xls з Telegram",
        "type": "n8n-nodes-base.telegram",
        "position": [
          3808,
          496
        ],
        "disabled": false
      },
      {
        "id": "e3e4b921-0864-480b-b900-60e619db2402",
        "name": "Підготувати .xls для Drive",
        "type": "n8n-nodes-base.code",
        "position": [
          4032,
          496
        ],
        "disabled": false
      },
      {
        "id": "dcb3e176-2fd7-410c-95f4-8ddceffa10ca",
        "name": "Завантажити .xls у Google Drive",
        "type": "n8n-nodes-base.googleDrive",
        "position": [
          4832,
          496
        ],
        "disabled": false
      },
      {
        "id": "c77e64cc-8ebe-4049-95cf-a97768f8f74e",
        "name": "Підтвердити завантаження .xls",
        "type": "n8n-nodes-base.code",
        "position": [
          5616,
          496
        ],
        "disabled": false
      },
      {
        "id": "if-photo-106",
        "name": "Це фото?",
        "type": "n8n-nodes-base.if",
        "position": [
          1344,
          880
        ],
        "disabled": false
      },
      {
        "id": "tg-dl-photo-107",
        "name": "Завантажити фото з Telegram",
        "type": "n8n-nodes-base.telegram",
        "position": [
          1792,
          576
        ],
        "disabled": false
      },
      {
        "id": "prep-vision-108",
        "name": "Підготувати запит Vision (gpt-4o)",
        "type": "n8n-nodes-base.code",
        "position": [
          2016,
          576
        ],
        "disabled": false
      },
      {
        "id": "http-vision-109",
        "name": "Розпізнати фото (gpt-4o Vision)",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          2240,
          576
        ],
        "disabled": false
      },
      {
        "id": "gather-photo-110",
        "name": "Зібрати текст (фото)",
        "type": "n8n-nodes-base.code",
        "position": [
          2464,
          576
        ],
        "disabled": false
      },
      {
        "id": "41b04663-f3b0-49bf-a50c-eaa4a7e7a4ef",
        "name": "Це голосове повідомлення?",
        "type": "n8n-nodes-base.if",
        "position": [
          1568,
          960
        ],
        "disabled": false
      },
      {
        "id": "478c6d15-7781-4ea9-9a8b-e9ef20e04a18",
        "name": "Завантажити голос з Telegram",
        "type": "n8n-nodes-base.telegram",
        "position": [
          1792,
          768
        ],
        "disabled": false
      },
      {
        "id": "79c8f529-b438-4404-a1c1-845ac51e5491",
        "name": "Перейменувати .oga у .ogg",
        "type": "n8n-nodes-base.code",
        "position": [
          2016,
          768
        ],
        "disabled": false
      },
      {
        "id": "e5a69340-35a6-49ae-81c2-93c8515203e1",
        "name": "Розпізнати голос (Whisper)",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          2240,
          768
        ],
        "disabled": false
      },
      {
        "id": "694bd75f-ab49-4faf-8969-de2b30916ec3",
        "name": "Зібрати текст (голос)",
        "type": "n8n-nodes-base.code",
        "position": [
          2464,
          768
        ],
        "disabled": false
      },
      {
        "id": "f2940ecc-13d2-41e6-a07b-ca9d8dc5eafd",
        "name": "Зібрати текст (текст)",
        "type": "n8n-nodes-base.code",
        "position": [
          2464,
          960
        ],
        "disabled": false
      },
      {
        "id": "9bbe9612-d31e-4b19-9bca-b23c4b097306",
        "name": "Уніфікувати запит",
        "type": "n8n-nodes-base.code",
        "position": [
          2688,
          32
        ],
        "disabled": false
      },
      {
        "id": "2b0cac4f-4f74-48d8-af5f-25ecabfab27b",
        "name": "Оновити статус (аналіз)",
        "type": "n8n-nodes-base.telegram",
        "position": [
          2912,
          32
        ],
        "disabled": false
      },
      {
        "id": "43f9189e-b10f-451d-ae48-15fa1fe094c0",
        "name": "Індикатор «друкує...» (2)",
        "type": "n8n-nodes-base.telegram",
        "position": [
          3136,
          32
        ],
        "disabled": false
      },
      {
        "id": "ae0df321-07ca-4d21-a00c-2b05694f3db1",
        "name": "Прочитати довідник для контексту",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          3360,
          32
        ],
        "disabled": false
      },
      {
        "id": "read-mem-ctx-111",
        "name": "Прочитати AI_Памʼять (контекст)",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          3584,
          32
        ],
        "disabled": false
      },
      {
        "id": "da882912-fa15-458d-a099-9338fcd569b3",
        "name": "Підготувати контекст і команди",
        "type": "n8n-nodes-base.code",
        "position": [
          3808,
          32
        ],
        "disabled": false
      },
      {
        "id": "if-shortcut-112",
        "name": "Це миттєва команда?",
        "type": "n8n-nodes-base.if",
        "position": [
          4032,
          32
        ],
        "disabled": false
      },
      {
        "id": "ai-agent-113",
        "name": "AI Agent",
        "type": "@n8n/n8n-nodes-langchain.agent",
        "position": [
          4768,
          0
        ],
        "disabled": false
      },
      {
        "id": "llm-luna-114",
        "name": "OpenAI Chat Model (LLM)",
        "type": "@n8n/n8n-nodes-langchain.lmChatOpenAi",
        "position": [
          4272,
          240
        ],
        "disabled": false
      },
      {
        "id": "mem-win-115",
        "name": "Simple Memory",
        "type": "@n8n/n8n-nodes-langchain.memoryBufferWindow",
        "position": [
          4400,
          240
        ],
        "disabled": false
      },
      {
        "id": "tool-card-116",
        "name": "tool_client_card",
        "type": "@n8n/n8n-nodes-langchain.toolWorkflow",
        "position": [
          4656,
          240
        ],
        "disabled": false
      },
      {
        "id": "tool-route-117",
        "name": "tool_route_list",
        "type": "@n8n/n8n-nodes-langchain.toolWorkflow",
        "position": [
          5168,
          240
        ],
        "disabled": false
      },
      {
        "id": "tool-hist-118",
        "name": "tool_payment_history",
        "type": "@n8n/n8n-nodes-langchain.toolWorkflow",
        "position": [
          5040,
          240
        ],
        "disabled": false
      },
      {
        "id": "tool-analytics-119",
        "name": "tool_analytics_search",
        "type": "@n8n/n8n-nodes-langchain.toolWorkflow",
        "position": [
          4528,
          240
        ],
        "disabled": false
      },
      {
        "id": "tool-comment-120",
        "name": "tool_update_comment",
        "type": "@n8n/n8n-nodes-langchain.toolWorkflow",
        "position": [
          5296,
          240
        ],
        "disabled": false
      },
      {
        "id": "tool-upd-route-121",
        "name": "tool_update_route",
        "type": "@n8n/n8n-nodes-langchain.toolWorkflow",
        "position": [
          5424,
          240
        ],
        "disabled": false
      },
      {
        "id": "tool-memory-122",
        "name": "tool_client_memory",
        "type": "@n8n/n8n-nodes-langchain.toolWorkflow",
        "position": [
          4784,
          240
        ],
        "disabled": false
      },
      {
        "id": "tool-deep-123",
        "name": "tool_deep_analyst",
        "type": "@n8n/n8n-nodes-langchain.toolWorkflow",
        "position": [
          4912,
          240
        ],
        "disabled": false
      },
      {
        "id": "post-agent-124",
        "name": "Обробити відповідь AI Agent",
        "type": "n8n-nodes-base.code",
        "position": [
          5616,
          112
        ],
        "disabled": false
      },
      {
        "id": "kb-switch-125",
        "name": "Маршрутизатор клавіатури",
        "type": "n8n-nodes-base.switch",
        "position": [
          5840,
          -32
        ],
        "disabled": false
      },
      {
        "id": "tg-send-confirm-126",
        "name": "Відповісти в Telegram (Confirm)",
        "type": "n8n-nodes-base.telegram",
        "position": [
          6064,
          -384
        ],
        "disabled": false
      },
      {
        "id": "tg-send-client-127",
        "name": "Відповісти в Telegram (Client)",
        "type": "n8n-nodes-base.telegram",
        "position": [
          6064,
          0
        ],
        "disabled": false
      },
      {
        "id": "51435460-570c-4169-a733-552dbbcc21f3",
        "name": "Відповісти в Telegram (Default)",
        "type": "n8n-nodes-base.telegram",
        "position": [
          6064,
          192
        ],
        "disabled": false
      },
      {
        "id": "37bc9b5b-3d85-484f-ae0b-1b266b29e138",
        "name": "Видалити статус-повідомлення",
        "type": "n8n-nodes-base.telegram",
        "position": [
          6288,
          -64
        ],
        "disabled": false
      },
      {
        "id": "if-tts-128",
        "name": "Потрібна голосова відповідь (TTS)?",
        "type": "n8n-nodes-base.if",
        "position": [
          6512,
          -64
        ],
        "disabled": false
      },
      {
        "id": "prep-tts-129",
        "name": "Підготувати запит TTS",
        "type": "n8n-nodes-base.code",
        "position": [
          6736,
          -480
        ],
        "disabled": false
      },
      {
        "id": "http-tts-130",
        "name": "OpenAI TTS (gpt-4o-mini-tts)",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          6960,
          -480
        ],
        "disabled": false
      },
      {
        "id": "ren-mp3-131",
        "name": "Перейменувати .mp3",
        "type": "n8n-nodes-base.code",
        "position": [
          7184,
          -480
        ],
        "disabled": false
      },
      {
        "id": "tg-send-audio-132",
        "name": "Надіслати аудіо в Telegram",
        "type": "n8n-nodes-base.telegram",
        "position": [
          7408,
          -480
        ],
        "disabled": false
      },
      {
        "id": "edbf7cc0-46da-4a15-8ecd-e8e9d2bdc59c",
        "name": "Зібрати лог AI_Витрати",
        "type": "n8n-nodes-base.code",
        "position": [
          7632,
          -352
        ],
        "disabled": false
      },
      {
        "id": "bedf6405-1028-47dc-bf9f-61a0d37a4166",
        "name": "Записати токени в AI_Витрати",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          7856,
          -352
        ],
        "disabled": false
      }
    ],
    "connections": {
      "AI Agent": {
        "main": [
          [
            {
              "node": "Обробити відповідь AI Agent",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "OpenAI Chat Model (LLM)": {
        "ai_languageModel": [
          [
            {
              "node": "AI Agent",
              "type": "ai_languageModel",
              "index": 0
            }
          ]
        ]
      },
      "OpenAI TTS (gpt-4o-mini-tts)": {
        "main": [
          [
            {
              "node": "Перейменувати .mp3",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Simple Memory": {
        "ai_memory": [
          [
            {
              "node": "AI Agent",
              "type": "ai_memory",
              "index": 0
            }
          ]
        ]
      },
      "tool_analytics_search": {
        "ai_tool": [
          [
            {
              "node": "AI Agent",
              "type": "ai_tool",
              "index": 0
            }
          ]
        ]
      },
      "tool_client_card": {
        "ai_tool": [
          [
            {
              "node": "AI Agent",
              "type": "ai_tool",
              "index": 0
            }
          ]
        ]
      },
      "tool_client_memory": {
        "ai_tool": [
          [
            {
              "node": "AI Agent",
              "type": "ai_tool",
              "index": 0
            }
          ]
        ]
      },
      "tool_deep_analyst": {
        "ai_tool": [
          [
            {
              "node": "AI Agent",
              "type": "ai_tool",
              "index": 0
            }
          ]
        ]
      },
      "tool_payment_history": {
        "ai_tool": [
          [
            {
              "node": "AI Agent",
              "type": "ai_tool",
              "index": 0
            }
          ]
        ]
      },
      "tool_route_list": {
        "ai_tool": [
          [
            {
              "node": "AI Agent",
              "type": "ai_tool",
              "index": 0
            }
          ]
        ]
      },
      "tool_update_comment": {
        "ai_tool": [
          [
            {
              "node": "AI Agent",
              "type": "ai_tool",
              "index": 0
            }
          ]
        ]
      },
      "tool_update_route": {
        "ai_tool": [
          [
            {
              "node": "AI Agent",
              "type": "ai_tool",
              "index": 0
            }
          ]
        ]
      },
      "Індикатор «друкує...»": {
        "main": [
          [
            {
              "node": "Це документ (.xls)?",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Індикатор «друкує...» (2)": {
        "main": [
          [
            {
              "node": "Прочитати довідник для контексту",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Видалити статус-повідомлення": {
        "main": [
          [
            {
              "node": "Потрібна голосова відповідь (TTS)?",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Вхідне повідомлення Telegram": {
        "main": [
          [
            {
              "node": "Перевірити доступ і тип повідомлення",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Відповісти в Telegram (Client)": {
        "main": [
          [
            {
              "node": "Видалити статус-повідомлення",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Відповісти в Telegram (Confirm)": {
        "main": [
          [
            {
              "node": "Видалити статус-повідомлення",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Відповісти в Telegram (Default)": {
        "main": [
          [
            {
              "node": "Видалити статус-повідомлення",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Відповісти на Callback (Telegram)": {
        "main": [
          [
            {
              "node": "Обробити Callback дію",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Завантажити .xls з Telegram": {
        "main": [
          [
            {
              "node": "Підготувати .xls для Drive",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Завантажити .xls у Google Drive": {
        "main": [
          [
            {
              "node": "Підтвердити завантаження .xls",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Завантажити голос з Telegram": {
        "main": [
          [
            {
              "node": "Перейменувати .oga у .ogg",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Завантажити фото з Telegram": {
        "main": [
          [
            {
              "node": "Підготувати запит Vision (gpt-4o)",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Записати підтверджену дію в Sheets": {
        "main": [
          [
            {
              "node": "Маршрутизатор клавіатури",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Зібрати лог AI_Витрати": {
        "main": [
          [
            {
              "node": "Записати токени в AI_Витрати",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Зібрати текст (голос)": {
        "main": [
          [
            {
              "node": "Уніфікувати запит",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Зібрати текст (текст)": {
        "main": [
          [
            {
              "node": "Уніфікувати запит",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Зібрати текст (фото)": {
        "main": [
          [
            {
              "node": "Уніфікувати запит",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Маршрутизатор клавіатури": {
        "main": [
          [
            {
              "node": "Відповісти в Telegram (Confirm)",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Відповісти в Telegram (Client)",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Відповісти в Telegram (Default)",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Надіслати аудіо в Telegram": {
        "main": [
          [
            {
              "node": "Зібрати лог AI_Витрати",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Обробити Callback дію": {
        "main": [
          [
            {
              "node": "Тип Callback дії",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Обробити відповідь AI Agent": {
        "main": [
          [
            {
              "node": "Маршрутизатор клавіатури",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Оновити статус (аналіз)": {
        "main": [
          [
            {
              "node": "Індикатор «друкує...» (2)",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Перевірити .xls документ": {
        "main": [
          [
            {
              "node": "Файл .xls коректний?",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Перевірити доступ і тип повідомлення": {
        "main": [
          [
            {
              "node": "Це callback_query?",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Перейменувати .mp3": {
        "main": [
          [
            {
              "node": "Надіслати аудіо в Telegram",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Перейменувати .oga у .ogg": {
        "main": [
          [
            {
              "node": "Розпізнати голос (Whisper)",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Показати «Обробляю...»": {
        "main": [
          [
            {
              "node": "Індикатор «друкує...»",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Потрібна голосова відповідь (TTS)?": {
        "main": [
          [
            {
              "node": "Підготувати запит TTS",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Зібрати лог AI_Витрати",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Прочитати AI_Памʼять (контекст)": {
        "main": [
          [
            {
              "node": "Підготувати контекст і команди",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Прочитати довідник для контексту": {
        "main": [
          [
            {
              "node": "Прочитати AI_Памʼять (контекст)",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Підготувати .xls для Drive": {
        "main": [
          [
            {
              "node": "Завантажити .xls у Google Drive",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Підготувати запит TTS": {
        "main": [
          [
            {
              "node": "OpenAI TTS (gpt-4o-mini-tts)",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Підготувати запит Vision (gpt-4o)": {
        "main": [
          [
            {
              "node": "Розпізнати фото (gpt-4o Vision)",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Підготувати контекст і команди": {
        "main": [
          [
            {
              "node": "Це миттєва команда?",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Підтвердити завантаження .xls": {
        "main": [
          [
            {
              "node": "Маршрутизатор клавіатури",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Розпізнати голос (Whisper)": {
        "main": [
          [
            {
              "node": "Зібрати текст (голос)",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Розпізнати фото (gpt-4o Vision)": {
        "main": [
          [
            {
              "node": "Зібрати текст (фото)",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Тип Callback дії": {
        "main": [
          [
            {
              "node": "Підготувати запит TTS",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Записати підтверджену дію в Sheets",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Уніфікувати запит",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Маршрутизатор клавіатури",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Уніфікувати запит": {
        "main": [
          [
            {
              "node": "Оновити статус (аналіз)",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Файл .xls коректний?": {
        "main": [
          [
            {
              "node": "Завантажити .xls з Telegram",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Маршрутизатор клавіатури",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Це callback_query?": {
        "main": [
          [
            {
              "node": "Відповісти на Callback (Telegram)",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Показати «Обробляю...»",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Це голосове повідомлення?": {
        "main": [
          [
            {
              "node": "Завантажити голос з Telegram",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Зібрати текст (текст)",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Це документ (.xls)?": {
        "main": [
          [
            {
              "node": "Перевірити .xls документ",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Це фото?",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Це миттєва команда?": {
        "main": [
          [
            {
              "node": "Маршрутизатор клавіатури",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "AI Agent",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Це фото?": {
        "main": [
          [
            {
              "node": "Завантажити фото з Telegram",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Це голосове повідомлення?",
              "type": "main",
              "index": 0
            }
          ]
        ]
      }
    }
  },
  "dc-wf-tools": {
    "name": "Дебет Контроль — Інструменти AI-агента (Tools)",
    "active": true,
    "nodes": [
      {
        "id": "trig-tools-1",
        "name": "Execute Workflow Trigger",
        "type": "n8n-nodes-base.executeWorkflowTrigger",
        "position": [
          0,
          0
        ],
        "disabled": false
      },
      {
        "id": "prep-tools-2",
        "name": "Підготувати параметри інструмента",
        "type": "n8n-nodes-base.code",
        "position": [
          240,
          0
        ],
        "disabled": false
      },
      {
        "id": "read-main-sheets-3",
        "name": "Прочитати основні дані Sheets",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          480,
          0
        ],
        "disabled": false
      },
      {
        "id": "read-memory-4",
        "name": "Прочитати AI_Памʼять",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          720,
          0
        ],
        "disabled": false
      },
      {
        "id": "if-journal-5",
        "name": "Потрібен Журнал_1С?",
        "type": "n8n-nodes-base.if",
        "position": [
          960,
          0
        ],
        "disabled": false
      },
      {
        "id": "read-journal-6",
        "name": "Прочитати Журнал_1С",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1200,
          -120
        ],
        "disabled": false
      },
      {
        "id": "exec-tool-7",
        "name": "Виконати інструмент",
        "type": "n8n-nodes-base.code",
        "position": [
          1440,
          0
        ],
        "disabled": false
      },
      {
        "id": "switch-exec-8",
        "name": "Тип виконання дії",
        "type": "n8n-nodes-base.switch",
        "position": [
          1680,
          0
        ],
        "disabled": false
      },
      {
        "id": "write-sheets-9",
        "name": "Записати в Google Sheets",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1940,
          -220
        ],
        "disabled": false
      },
      {
        "id": "create-mem-tab-10",
        "name": "Створити вкладку AI_Памʼять",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1940,
          -40
        ],
        "disabled": false
      },
      {
        "id": "append-mem-new-11",
        "name": "Додати запис в AI_Памʼять (нова)",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          2180,
          -40
        ],
        "disabled": false
      },
      {
        "id": "append-mem-12",
        "name": "Додати запис в AI_Памʼять",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1940,
          120
        ],
        "disabled": false
      },
      {
        "id": "deep-analyst-13",
        "name": "OpenAI Deep Analyst (gpt-4o)",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1940,
          280
        ],
        "disabled": false
      },
      {
        "id": "tool-resp-14",
        "name": "Сформувати відповідь інструмента",
        "type": "n8n-nodes-base.code",
        "position": [
          2440,
          80
        ],
        "disabled": false
      }
    ],
    "connections": {
      "Execute Workflow Trigger": {
        "main": [
          [
            {
              "node": "Підготувати параметри інструмента",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Підготувати параметри інструмента": {
        "main": [
          [
            {
              "node": "Прочитати основні дані Sheets",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Прочитати основні дані Sheets": {
        "main": [
          [
            {
              "node": "Прочитати AI_Памʼять",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Прочитати AI_Памʼять": {
        "main": [
          [
            {
              "node": "Потрібен Журнал_1С?",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Потрібен Журнал_1С?": {
        "main": [
          [
            {
              "node": "Прочитати Журнал_1С",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Виконати інструмент",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Прочитати Журнал_1С": {
        "main": [
          [
            {
              "node": "Виконати інструмент",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Виконати інструмент": {
        "main": [
          [
            {
              "node": "Тип виконання дії",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Тип виконання дії": {
        "main": [
          [
            {
              "node": "Записати в Google Sheets",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Створити вкладку AI_Памʼять",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Додати запис в AI_Памʼять",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "OpenAI Deep Analyst (gpt-4o)",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Сформувати відповідь інструмента",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Створити вкладку AI_Памʼять": {
        "main": [
          [
            {
              "node": "Додати запис в AI_Памʼять (нова)",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Записати в Google Sheets": {
        "main": [
          [
            {
              "node": "Сформувати відповідь інструмента",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Додати запис в AI_Памʼять (нова)": {
        "main": [
          [
            {
              "node": "Сформувати відповідь інструмента",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Додати запис в AI_Памʼять": {
        "main": [
          [
            {
              "node": "Сформувати відповідь інструмента",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "OpenAI Deep Analyst (gpt-4o)": {
        "main": [
          [
            {
              "node": "Сформувати відповідь інструмента",
              "type": "main",
              "index": 0
            }
          ]
        ]
      }
    }
  },
  "dc-wf-etl-fifo": {
    "name": "Дебет Контроль — 1С → Google Sheets → Telegram (ETL & FIFO)",
    "active": true,
    "nodes": [
      {
        "id": "4336b936-8999-42f0-a3d3-e18a9e7cedac",
        "name": "Запуск від Google Drive Push",
        "type": "n8n-nodes-base.executeWorkflowTrigger",
        "position": [
          32,
          0
        ],
        "disabled": false
      },
      {
        "id": "b341a403-97ab-4e5e-8c7a-48e41e48e52d",
        "name": "Ручний запуск",
        "type": "n8n-nodes-base.manualTrigger",
        "position": [
          32,
          224
        ],
        "disabled": false
      },
      {
        "id": "0dc5e61b-2449-4401-996f-4df18ef9100a",
        "name": "Пошук .xls у папці Drive",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          288,
          96
        ],
        "disabled": false
      },
      {
        "id": "2e96ede1-ef45-459a-a03f-6e443048834a",
        "name": "Вибрати найновіший .xls",
        "type": "n8n-nodes-base.code",
        "position": [
          544,
          96
        ],
        "disabled": false
      },
      {
        "id": "5671cd38-3649-47cd-a36f-660837cd313c",
        "name": "Завантажити .xls з Drive",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          800,
          96
        ],
        "disabled": false
      },
      {
        "id": "7ff5c4fc-9bb2-4efe-b643-38ab57ba652b",
        "name": "Конвертувати .xls у Base64",
        "type": "n8n-nodes-base.extractFromFile",
        "position": [
          1056,
          96
        ],
        "disabled": false
      },
      {
        "id": "d62a50f0-a303-4c80-a624-9b3dec77b23b",
        "name": "Прочитати Google Таблицю та коментарі",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1328,
          96
        ],
        "disabled": false
      },
      {
        "id": "99630354-2538-4556-adb8-1895914ff7aa",
        "name": "Розрахувати борги та підготувати Sheets",
        "type": "n8n-nodes-base.code",
        "position": [
          1584,
          96
        ],
        "disabled": false
      },
      {
        "id": "9118c9a7-c563-4fbc-a422-1f3c5ce92849",
        "name": "Пакетне оновлення (по черзі)",
        "type": "n8n-nodes-base.splitInBatches",
        "position": [
          256,
          544
        ],
        "disabled": false
      },
      {
        "id": "3fc5794b-2a22-4cca-8f29-626b3bb0f999",
        "name": "Записати в Google Sheets",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          464,
          688
        ],
        "disabled": false
      },
      {
        "id": "b5501125-394f-4385-9469-fb203c19e8f2",
        "name": "Зафіксувати оброблений файл",
        "type": "n8n-nodes-base.code",
        "position": [
          464,
          448
        ],
        "disabled": false
      },
      {
        "id": "249f2d2c-e0eb-4597-8e5f-d2e2daf107f6",
        "name": "Є аномалії для ШІ?",
        "type": "n8n-nodes-base.if",
        "position": [
          672,
          448
        ],
        "disabled": false
      },
      {
        "id": "cade519a-7bc0-446b-a1b3-5831ee92499f",
        "name": "ШІ Сторож аномалій (OpenAI)",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          880,
          352
        ],
        "disabled": false
      },
      {
        "id": "d9f5bedb-fbcc-4ebf-8efc-e1ec56a03780",
        "name": "Додати висновок ШІ до звіту",
        "type": "n8n-nodes-base.code",
        "position": [
          1088,
          352
        ],
        "disabled": false
      },
      {
        "id": "14f981d8-9bfb-4ef4-9305-210300e55671",
        "name": "Звіт у Telegram",
        "type": "n8n-nodes-base.telegram",
        "position": [
          1296,
          496
        ],
        "disabled": false
      },
      {
        "id": "5517c077-e609-4ff9-89cf-2a23f325e62c",
        "name": "Зібрати лог AI_Витрати (Сторож)",
        "type": "n8n-nodes-base.code",
        "position": [
          1504,
          496
        ],
        "disabled": false
      },
      {
        "id": "2b231676-9c49-4cfa-aeed-dd6fe494ad97",
        "name": "Записати токени в AI_Витрати (Сторож)",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1712,
          496
        ],
        "disabled": false
      }
    ],
    "connections": {
      "Запуск від Google Drive Push": {
        "main": [
          [
            {
              "node": "Пошук .xls у папці Drive",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Ручний запуск": {
        "main": [
          [
            {
              "node": "Пошук .xls у папці Drive",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Пошук .xls у папці Drive": {
        "main": [
          [
            {
              "node": "Вибрати найновіший .xls",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Вибрати найновіший .xls": {
        "main": [
          [
            {
              "node": "Завантажити .xls з Drive",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Завантажити .xls з Drive": {
        "main": [
          [
            {
              "node": "Конвертувати .xls у Base64",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Конвертувати .xls у Base64": {
        "main": [
          [
            {
              "node": "Прочитати Google Таблицю та коментарі",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Прочитати Google Таблицю та коментарі": {
        "main": [
          [
            {
              "node": "Розрахувати борги та підготувати Sheets",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Розрахувати борги та підготувати Sheets": {
        "main": [
          [
            {
              "node": "Пакетне оновлення (по черзі)",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Пакетне оновлення (по черзі)": {
        "main": [
          [
            {
              "node": "Зафіксувати оброблений файл",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Записати в Google Sheets",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Записати в Google Sheets": {
        "main": [
          [
            {
              "node": "Пакетне оновлення (по черзі)",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Зафіксувати оброблений файл": {
        "main": [
          [
            {
              "node": "Є аномалії для ШІ?",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Є аномалії для ШІ?": {
        "main": [
          [
            {
              "node": "ШІ Сторож аномалій (OpenAI)",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Звіт у Telegram",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "ШІ Сторож аномалій (OpenAI)": {
        "main": [
          [
            {
              "node": "Додати висновок ШІ до звіту",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Додати висновок ШІ до звіту": {
        "main": [
          [
            {
              "node": "Звіт у Telegram",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Звіт у Telegram": {
        "main": [
          [
            {
              "node": "Зібрати лог AI_Витрати (Сторож)",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Зібрати лог AI_Витрати (Сторож)": {
        "main": [
          [
            {
              "node": "Записати токени в AI_Витрати (Сторож)",
              "type": "main",
              "index": 0
            }
          ]
        ]
      }
    }
  },
  "dc-wf-mini-app": {
    "name": "Дебет Контроль — Telegram Mini App (Веб-дашборд)",
    "active": true,
    "nodes": [
      {
        "id": "611eb079-6cc1-436d-aac5-40c69e481255",
        "name": "GET Сторінка Mini App",
        "type": "n8n-nodes-base.webhook",
        "position": [
          0,
          0
        ],
        "disabled": false
      },
      {
        "id": "1a2bf54f-1af7-40bd-8548-279d9f8eb164",
        "name": "Підготувати HTML Mini App",
        "type": "n8n-nodes-base.code",
        "position": [
          260,
          0
        ],
        "disabled": false
      },
      {
        "id": "ae15b98c-d56e-443c-9b13-72a2bd961157",
        "name": "Віддати HTML Mini App",
        "type": "n8n-nodes-base.respondToWebhook",
        "position": [
          520,
          0
        ],
        "disabled": false
      },
      {
        "id": "7651b8ba-3283-470f-81f7-6c9301b0ac02",
        "name": "POST API Mini App",
        "type": "n8n-nodes-base.webhook",
        "position": [
          0,
          260
        ],
        "disabled": false
      },
      {
        "id": "7c4ffb15-d995-4bc2-b629-af52a9a6d692",
        "name": "Перевірити доступ та дію",
        "type": "n8n-nodes-base.code",
        "position": [
          260,
          260
        ],
        "disabled": false
      },
      {
        "id": "3762b0a9-ff81-45d1-b991-25132b882aa1",
        "name": "Доступ дозволено?",
        "type": "n8n-nodes-base.if",
        "position": [
          520,
          260
        ],
        "disabled": false
      },
      {
        "id": "90bd305e-d515-4245-afb7-bc93a9bd69cd",
        "name": "Це завантаження (load)?",
        "type": "n8n-nodes-base.if",
        "position": [
          780,
          180
        ],
        "disabled": false
      },
      {
        "id": "36a7159a-ec1d-49f6-8335-898fcf7025f5",
        "name": "Прочитати дані Sheets (load)",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1040,
          80
        ],
        "disabled": false
      },
      {
        "id": "9aa9435f-c681-4344-ae1a-a619098c359f",
        "name": "Сформувати JSON для Mini App",
        "type": "n8n-nodes-base.code",
        "position": [
          1300,
          80
        ],
        "disabled": false
      },
      {
        "id": "e703d7de-9455-41c2-95eb-542c1523cc56",
        "name": "Звірити рядок у Sheets",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1040,
          300
        ],
        "disabled": false
      },
      {
        "id": "2968c4ea-25da-4d00-a021-289f722a15a7",
        "name": "Підготувати безпечний запис",
        "type": "n8n-nodes-base.code",
        "position": [
          1300,
          300
        ],
        "disabled": false
      },
      {
        "id": "2fccc344-221b-43db-9a07-3c65682dc219",
        "name": "Рядок знайдено?",
        "type": "n8n-nodes-base.if",
        "position": [
          1540,
          300
        ],
        "disabled": false
      },
      {
        "id": "b33ec35e-36e0-426a-8689-4d0db5c55886",
        "name": "Записати комірку в Sheets",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1800,
          240
        ],
        "disabled": false
      },
      {
        "id": "44414446-d1bf-44c5-b130-35c7cb733b22",
        "name": "Підтвердити запис",
        "type": "n8n-nodes-base.code",
        "position": [
          2040,
          240
        ],
        "disabled": false
      },
      {
        "id": "d679392f-7a0c-4c05-8c46-124fc7dc8fb4",
        "name": "Відповісти JSON",
        "type": "n8n-nodes-base.respondToWebhook",
        "position": [
          2300,
          180
        ],
        "disabled": false
      }
    ],
    "connections": {
      "GET Сторінка Mini App": {
        "main": [
          [
            {
              "node": "Підготувати HTML Mini App",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Підготувати HTML Mini App": {
        "main": [
          [
            {
              "node": "Віддати HTML Mini App",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "POST API Mini App": {
        "main": [
          [
            {
              "node": "Перевірити доступ та дію",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Перевірити доступ та дію": {
        "main": [
          [
            {
              "node": "Доступ дозволено?",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Доступ дозволено?": {
        "main": [
          [
            {
              "node": "Це завантаження (load)?",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Відповісти JSON",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Це завантаження (load)?": {
        "main": [
          [
            {
              "node": "Прочитати дані Sheets (load)",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Звірити рядок у Sheets",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Прочитати дані Sheets (load)": {
        "main": [
          [
            {
              "node": "Сформувати JSON для Mini App",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Сформувати JSON для Mini App": {
        "main": [
          [
            {
              "node": "Відповісти JSON",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Звірити рядок у Sheets": {
        "main": [
          [
            {
              "node": "Підготувати безпечний запис",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Підготувати безпечний запис": {
        "main": [
          [
            {
              "node": "Рядок знайдено?",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Рядок знайдено?": {
        "main": [
          [
            {
              "node": "Записати комірку в Sheets",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Відповісти JSON",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Записати комірку в Sheets": {
        "main": [
          [
            {
              "node": "Підтвердити запис",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Підтвердити запис": {
        "main": [
          [
            {
              "node": "Відповісти JSON",
              "type": "main",
              "index": 0
            }
          ]
        ]
      }
    }
  },
  "dc-wf-drive-push": {
    "name": "Дебет Контроль — Push-тригер Google Drive",
    "active": true,
    "nodes": [
      {
        "id": "82449c98-bb48-4d94-9b7e-876d96ec399f",
        "name": "Google Drive Push Webhook",
        "type": "n8n-nodes-base.webhook",
        "position": [
          0,
          0
        ],
        "disabled": false
      },
      {
        "id": "612e1085-e374-4727-b287-1eabb144b6f3",
        "name": "Перевірити Push-заголовки",
        "type": "n8n-nodes-base.code",
        "position": [
          260,
          0
        ],
        "disabled": false
      },
      {
        "id": "2bfa4111-f3bf-4193-8c76-50b59335ad1a",
        "name": "Отримати зміни Drive (changes.list)",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          520,
          0
        ],
        "disabled": false
      },
      {
        "id": "b4689732-5e0e-47c6-b3cc-ab89d9fd9e6d",
        "name": "Відфільтрувати нові .xls у папці Дебет Контроль",
        "type": "n8n-nodes-base.code",
        "position": [
          780,
          0
        ],
        "disabled": false
      },
      {
        "id": "9af2cc47-6e26-492f-873b-5aa458ca3f6e",
        "name": "Запустити обробку Дебет Контроль",
        "type": "n8n-nodes-base.executeWorkflow",
        "position": [
          1060,
          0
        ],
        "disabled": false
      },
      {
        "id": "8665629e-9183-440a-8e42-d5a710726e18",
        "name": "Оновлення підписки (щодня о 06:00)",
        "type": "n8n-nodes-base.scheduleTrigger",
        "position": [
          0,
          260
        ],
        "disabled": false
      },
      {
        "id": "b2815ee6-f2b9-4c0f-a88c-b91d1f5e9799",
        "name": "Активувати підписку вручну",
        "type": "n8n-nodes-base.manualTrigger",
        "position": [
          0,
          440
        ],
        "disabled": false
      },
      {
        "id": "fa3b8d09-d912-439d-8c9b-def0a8e8cb41",
        "name": "Отримати startPageToken",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          260,
          340
        ],
        "disabled": false
      },
      {
        "id": "5e0d9ca5-39ff-40d0-a8bf-bf5c78e9855a",
        "name": "Підготувати параметри каналу",
        "type": "n8n-nodes-base.code",
        "position": [
          520,
          340
        ],
        "disabled": false
      },
      {
        "id": "a4952fba-1c00-4e48-aa0d-0783a2a79e63",
        "name": "Підписатися на Google Drive Push",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          780,
          340
        ],
        "disabled": false
      },
      {
        "id": "9765ef01-6d07-480c-9972-e344feecd888",
        "name": "Зберегти канал та перевірити старий",
        "type": "n8n-nodes-base.code",
        "position": [
          1040,
          340
        ],
        "disabled": false
      },
      {
        "id": "fa3d9fb9-5857-464e-a0d2-a5369e6adfa0",
        "name": "Зупинити старий канал",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1300,
          340
        ],
        "disabled": false
      }
    ],
    "connections": {
      "Google Drive Push Webhook": {
        "main": [
          [
            {
              "node": "Перевірити Push-заголовки",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Перевірити Push-заголовки": {
        "main": [
          [
            {
              "node": "Отримати зміни Drive (changes.list)",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Отримати зміни Drive (changes.list)": {
        "main": [
          [
            {
              "node": "Відфільтрувати нові .xls у папці Дебет Контроль",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Відфільтрувати нові .xls у папці Дебет Контроль": {
        "main": [
          [
            {
              "node": "Запустити обробку Дебет Контроль",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Оновлення підписки (щодня о 06:00)": {
        "main": [
          [
            {
              "node": "Отримати startPageToken",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Активувати підписку вручну": {
        "main": [
          [
            {
              "node": "Отримати startPageToken",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Отримати startPageToken": {
        "main": [
          [
            {
              "node": "Підготувати параметри каналу",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Підготувати параметри каналу": {
        "main": [
          [
            {
              "node": "Підписатися на Google Drive Push",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Підписатися на Google Drive Push": {
        "main": [
          [
            {
              "node": "Зберегти канал та перевірити старий",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Зберегти канал та перевірити старий": {
        "main": [
          [
            {
              "node": "Зупинити старий канал",
              "type": "main",
              "index": 0
            }
          ]
        ]
      }
    }
  },
  "dc-wf-daily-route": {
    "name": "Дебет Контроль — Маршрут дня (Telegram о 09:00)",
    "active": true,
    "nodes": [
      {
        "id": "a300563b-2401-4e3d-b358-733050d12403",
        "name": "Щоранку о 09:00 (Пн–Пт, Нд)",
        "type": "n8n-nodes-base.scheduleTrigger",
        "position": [
          0,
          0
        ],
        "disabled": false
      },
      {
        "id": "be7cb501-c6ef-4993-88cc-303c73103c0c",
        "name": "Ручний запуск",
        "type": "n8n-nodes-base.manualTrigger",
        "position": [
          0,
          220
        ],
        "disabled": false
      },
      {
        "id": "3285454d-e7c3-4c20-98b9-8c0d5cda569e",
        "name": "Прочитати Маршрути, Накладні та Зведення",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          280,
          100
        ],
        "disabled": false
      },
      {
        "id": "c041bcf1-5dc5-46ab-8373-0c3b513321b5",
        "name": "Сформувати список боржників на сьогодні",
        "type": "n8n-nodes-base.code",
        "position": [
          560,
          100
        ],
        "disabled": false
      },
      {
        "id": "acd756ea-53ef-4772-874f-a765f44b79a8",
        "name": "Надіслати маршрут у Telegram",
        "type": "n8n-nodes-base.telegram",
        "position": [
          840,
          100
        ],
        "disabled": false
      }
    ],
    "connections": {
      "Щоранку о 09:00 (Пн–Пт, Нд)": {
        "main": [
          [
            {
              "node": "Прочитати Маршрути, Накладні та Зведення",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Ручний запуск": {
        "main": [
          [
            {
              "node": "Прочитати Маршрути, Накладні та Зведення",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Прочитати Маршрути, Накладні та Зведення": {
        "main": [
          [
            {
              "node": "Сформувати список боржників на сьогодні",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Сформувати список боржників на сьогодні": {
        "main": [
          [
            {
              "node": "Надіслати маршрут у Telegram",
              "type": "main",
              "index": 0
            }
          ]
        ]
      }
    }
  },
  "dc-wf-error-handler": {
    "name": "Дебет Контроль — Сповіщення про помилки (Error Handler)",
    "active": true,
    "nodes": [
      {
        "id": "269f4c12-1891-4cc5-b6a9-b4e7840d6f8f",
        "name": "Error Trigger",
        "type": "n8n-nodes-base.errorTrigger",
        "position": [
          0,
          0
        ],
        "disabled": false
      },
      {
        "id": "f5142d45-6aab-4875-86ae-4adeb2199321",
        "name": "Сформувати алерт помилки",
        "type": "n8n-nodes-base.code",
        "position": [
          280,
          0
        ],
        "disabled": false
      },
      {
        "id": "b94bcdff-0ee8-401c-9f9e-5553e4ed4e6d",
        "name": "Надіслати алерт у Telegram",
        "type": "n8n-nodes-base.telegram",
        "position": [
          560,
          0
        ],
        "disabled": false
      }
    ],
    "connections": {
      "Error Trigger": {
        "main": [
          [
            {
              "node": "Сформувати алерт помилки",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Сформувати алерт помилки": {
        "main": [
          [
            {
              "node": "Надіслати алерт у Telegram",
              "type": "main",
              "index": 0
            }
          ]
        ]
      }
    }
  }
};

export const DEBT_CONTROL_SCENES: CaseSceneDescriptor[] = [
  {
    "id": "dc-scene-mini-app-ui",
    "kind": "ui-web",
    "titleUk": "Telegram Mini App BI",
    "titleEn": "Telegram Mini App BI",
    "captionUk": "Serverless веб-дашборд прямо всередині Telegram без окремого бекенду: KPI дебіторки, світлофор прострочки, маршрути та безпечне редагування коментарів.",
    "captionEn": "Serverless web BI dashboard embedded inside Telegram with zero separate backend: AR KPIs, overdue aging tiers, routes, and safe comment edits.",
    "mediaId": "dc-ui-mini-app",
    "n8nWorkflowId": "",
    "hotspots": [
      {
        "id": "hs-ma-1",
        "xPct": 28,
        "yPct": 34,
        "titleUk": "Головний екран власника",
        "titleEn": "Executive KPI Cockpit",
        "noteUk": "Загальний борг, прострочка >21 дня та критичні клієнти — зчитується з телефона за 5 секунд без зуму Excel.",
        "noteEn": "Total AR, >21d overdue, and top priority accounts readable on mobile in 5 seconds without zooming spreadsheets."
      },
      {
        "id": "hs-ma-2",
        "xPct": 72,
        "yPct": 58,
        "titleUk": "Картка клієнта й накладні",
        "titleEn": "Client Card & Invoices",
        "noteUk": "Деталізація по кожній накладній FIFO та безпечний запис коментарів назад у Google Sheets із валідацією рядка.",
        "noteEn": "Per-invoice FIFO breakdown with safe write-back of manager comments to Google Sheets via row verification."
      }
    ]
  },
  {
    "id": "dc-scene-voice-agent-ui",
    "kind": "ui-telegram",
    "titleUk": "Голосовий AI-агент (TG)",
    "titleEn": "Voice AI Agent (TG)",
    "captionUk": "Мультимодальний AI-помічник українською: розуміє голос (Whisper), фото документів (gpt-4o Vision), файли .xls із 1С і текст; підтверджує зміни через inline-кнопки.",
    "captionEn": "Multimodal Ukrainian AI assistant: handles voice (Whisper), document photos (gpt-4o Vision), 1C .xls files, and text with inline HITL confirmation buttons.",
    "mediaId": "dc-ui-voice-agent",
    "n8nWorkflowId": "",
    "hotspots": [
      {
        "id": "hs-va-1",
        "xPct": 30,
        "yPct": 38,
        "titleUk": "4 формати входу",
        "titleEn": "4 Input Modalities",
        "noteUk": "Голос, фото накладної, .xls вивантаження з 1С або звичайний текст — усе нормалізується в єдиний запит.",
        "noteEn": "Voice notes, invoice photos, 1C .xls exports, or plain text — all normalized into a unified agent prompt."
      },
      {
        "id": "hs-va-2",
        "xPct": 70,
        "yPct": 62,
        "titleUk": "HITL-підтвердження та TTS",
        "titleEn": "HITL Guardrail & TTS",
        "noteUk": "Жоден запис у таблицю не відбувається без кліку «Підтвердити»; за запитом агент відповідає голосом (OpenAI TTS).",
        "noteEn": "No write mutation executes without an explicit Confirm click; optional voice reply via OpenAI TTS."
      }
    ]
  },
  {
    "id": "dc-scene-wf-ai-agent",
    "kind": "n8n-json",
    "titleUk": "n8n: AI-агент (58 нод)",
    "titleEn": "n8n: AI Agent (58 nodes)",
    "captionUk": "Головний оркестратор AI-агента: 4 канали входу, OpenAI LLM + памʼять + 8 модульних інструментів tool_*, callback-підтвердження, TTS та облік токенів у AI_Витрати (~7.7с медіана).",
    "captionEn": "Flagship AI Agent orchestrator: 4 input channels, OpenAI LLM + memory + 8 modular tool_* sub-workflows, callback confirmation guardrail, TTS, and token cost logging (~7.7s median).",
    "mediaId": "",
    "n8nWorkflowId": "dc-wf-ai-agent",
    "hotspots": []
  },
  {
    "id": "dc-scene-wf-tools",
    "kind": "n8n-json",
    "titleUk": "n8n: Інструменти (14 нод)",
    "titleEn": "n8n: Agent Tools (14 nodes)",
    "captionUk": "Модульний sub-workflow інструментів агента: читає актуальні вкладки Sheets, AI_Памʼять і Журнал_1С, виконує 5 read-інструментів, 3 write-дії та глибокий аналіз через gpt-4o.",
    "captionEn": "Modular tool sub-workflow: reads live Sheets tabs, AI_Memory, and 1C Journal, routing 5 read tools, 3 write mutations, and deep analysis via gpt-4o.",
    "mediaId": "",
    "n8nWorkflowId": "dc-wf-tools",
    "hotspots": []
  },
  {
    "id": "dc-scene-wf-etl",
    "kind": "n8n-json",
    "titleUk": "n8n: 1С ETL & FIFO (19 нод)",
    "titleEn": "n8n: 1C ETL & FIFO (19 nodes)",
    "captionUk": "Ядро розрахунку боргів: забирає найновіший .xls із 1С, рахує FIFO-прострочку чистим JS зі збереженням коментарів, оновлює 6 вкладок Sheets і викликає OpenAI лише при аномаліях ($0 у нормі).",
    "captionEn": "Core AR engine: ingests the latest 1C .xls export, computes FIFO aging in Pure JS while preserving manager notes, batch-updates 6 Sheets tabs, and invokes OpenAI only on anomalies ($0 routine).",
    "mediaId": "",
    "n8nWorkflowId": "dc-wf-etl-fifo",
    "hotspots": []
  },
  {
    "id": "dc-scene-wf-miniapp",
    "kind": "n8n-json",
    "titleUk": "n8n: Mini App API (16 нод)",
    "titleEn": "n8n: Mini App API (16 nodes)",
    "captionUk": "Serverless бекенд Telegram Mini App: GET-вебхук віддає SPA HTML, а POST-вебхук перевіряє Telegram-доступ, віддає JSON-зріз дебіторки та безпечно зберігає коментарі в Sheets.",
    "captionEn": "Serverless Telegram Mini App backend: GET webhook serves the SPA HTML while POST webhook verifies Telegram auth, serves live AR JSON, and safely persists comment updates.",
    "mediaId": "",
    "n8nWorkflowId": "dc-wf-mini-app",
    "hotspots": []
  },
  {
    "id": "dc-scene-wf-push",
    "kind": "n8n-json",
    "titleUk": "n8n: Drive Push (13 нод)",
    "titleEn": "n8n: Drive Push (13 nodes)",
    "captionUk": "Подієвий тригер Google Drive Push без polling: миттєво ловить новий .xls за 2–5 сек через changes.list і щоранку о 06:00 автоматично перепідписує канал і гасить старий.",
    "captionEn": "Event-driven Google Drive Push trigger without polling: detects new .xls uploads in 2–5s via changes.list and auto-renews the watch channel daily at 06:00.",
    "mediaId": "",
    "n8nWorkflowId": "dc-wf-drive-push",
    "hotspots": []
  },
  {
    "id": "dc-scene-wf-route",
    "kind": "n8n-json",
    "titleUk": "n8n: Маршрут дня (6 нод)",
    "titleEn": "n8n: Daily Route (6 nodes)",
    "captionUk": "Автоматичний ранковий план збору коштів о 09:00: звіряє графік маршрутів, відкриті накладні та зведення боргів і надсилає готовий список візитів у Telegram.",
    "captionEn": "Automated 09:00 daily collection plan: cross-references route schedules, open invoices, and AR summary to deliver an actionable visit list in Telegram.",
    "mediaId": "",
    "n8nWorkflowId": "dc-wf-daily-route",
    "hotspots": []
  },
  {
    "id": "dc-scene-wf-error",
    "kind": "n8n-json",
    "titleUk": "n8n: Error Handler (4 ноди)",
    "titleEn": "n8n: Error Handler (4 nodes)",
    "captionUk": "Централізований моніторинг збоїв усіх 7 воркфлоу: миттєво перехоплює винятки через Error Trigger і шле структурований технічний алерт у Telegram.",
    "captionEn": "Centralized failure monitoring across all 7 workflows: catches runtime exceptions via Error Trigger and delivers structured technical alerts to Telegram.",
    "mediaId": "",
    "n8nWorkflowId": "dc-wf-error-handler",
    "hotspots": []
  }
];
