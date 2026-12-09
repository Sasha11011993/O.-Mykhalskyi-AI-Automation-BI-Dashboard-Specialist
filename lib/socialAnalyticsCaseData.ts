// Auto-generated sanitized snapshot of the 2-workflow (74-node) Social Analytics n8n ecosystem.
// Sanitized, zero PII, 100% real production architecture.
import type { CaseSceneDescriptor } from './caseStudioTypes';
import type { N8nRawWorkflow } from './n8nWorkflowEngine';

export const SOCIAL_ANALYTICS_MEDIA_MAP: Record<string, string> = {
  "sa-ui-desktop": "/assets/cases/social-analytics/dashboard-desktop.jpg",
  "sa-ui-mobile": "/assets/cases/social-analytics/dashboard-mobile.jpg"
};

export const SOCIAL_ANALYTICS_WORKFLOWS: Record<string, N8nRawWorkflow> = {
  "sa-wf-all-platforms": {
    "name": "Social Analytics — All Platforms",
    "active": true,
    "nodes": [
      {
        "id": "bb13b747-f8be-4017-99cf-59aaf74a2a20",
        "name": "Імпорт аналітики LinkedIn",
        "type": "n8n-nodes-base.formTrigger",
        "position": [
          640,
          1872
        ],
        "disabled": false
      },
      {
        "id": "c383e4c9-efb8-4216-a810-50fa0aa581d5",
        "name": "Parse Excel",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1632,
          896
        ],
        "disabled": false
      },
      {
        "id": "332a5d0c-1771-43ac-ab66-3778e2cff17e",
        "name": "Save Summary",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          3184,
          256
        ],
        "disabled": false
      },
      {
        "id": "b2434af5-863c-4a4b-bc60-40989d785069",
        "name": "Split Daily",
        "type": "n8n-nodes-base.splitOut",
        "position": [
          3184,
          448
        ],
        "disabled": false
      },
      {
        "id": "f0c0c249-04cd-4745-a716-de476e2a36b4",
        "name": "Upsert Daily",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          3408,
          448
        ],
        "disabled": false
      },
      {
        "id": "c82d9617-6329-49b1-a90c-0ea4a893acb8",
        "name": "Split Posts",
        "type": "n8n-nodes-base.splitOut",
        "position": [
          3184,
          736
        ],
        "disabled": false
      },
      {
        "id": "464d6eaf-1ac5-4a38-a225-c5b725636aa2",
        "name": "Upsert Posts",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          3408,
          736
        ],
        "disabled": false
      },
      {
        "id": "da768acf-ae6c-423c-b955-722ca7fca9a0",
        "name": "Python OK?",
        "type": "n8n-nodes-base.if",
        "position": [
          1888,
          800
        ],
        "disabled": false
      },
      {
        "id": "b9f86295-0ff7-4c3a-be74-4d28139a9d78",
        "name": "Restore File",
        "type": "n8n-nodes-base.code",
        "position": [
          2128,
          1376
        ],
        "disabled": false
      },
      {
        "id": "e4224e6c-349f-4560-a5f7-3f1d70290c14",
        "name": "ВІДКРИТТЯ",
        "type": "n8n-nodes-base.extractFromFile",
        "position": [
          2352,
          992
        ],
        "disabled": false
      },
      {
        "id": "2e6878b9-418a-4ba2-b89b-8f4652198a32",
        "name": "ЗАЛУЧЕННЯ",
        "type": "n8n-nodes-base.extractFromFile",
        "position": [
          2352,
          1184
        ],
        "disabled": false
      },
      {
        "id": "1b25b77f-aa81-4b0e-bbb7-3cd0120cc965",
        "name": "ПОСЛІДОВНИКИ",
        "type": "n8n-nodes-base.extractFromFile",
        "position": [
          2352,
          1376
        ],
        "disabled": false
      },
      {
        "id": "b752e46f-97a6-4eed-bb8c-c20c3a8dca77",
        "name": "НЕЩОДАВНІ ДОПИСИ",
        "type": "n8n-nodes-base.extractFromFile",
        "position": [
          2352,
          1568
        ],
        "disabled": false
      },
      {
        "id": "64641ff6-6f9f-43d3-b4d5-7d35dac77f58",
        "name": "НАЙКРАЩІ ДОПИСИ",
        "type": "n8n-nodes-base.extractFromFile",
        "position": [
          2352,
          1760
        ],
        "disabled": false
      },
      {
        "id": "372180d5-12f3-4137-9b2d-761447b9d89b",
        "name": "Wait All Sheets",
        "type": "n8n-nodes-base.merge",
        "position": [
          2576,
          1328
        ],
        "disabled": false
      },
      {
        "id": "968dcb9e-c56c-4807-b683-d28838e28307",
        "name": "Parse Native",
        "type": "n8n-nodes-base.code",
        "position": [
          2800,
          1376
        ],
        "disabled": false
      },
      {
        "id": "66b5593c-9301-4da2-9234-d9d7702ae832",
        "name": "FB Page Posts + Insights",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1632,
          1328
        ],
        "disabled": false
      },
      {
        "id": "33d583c8-4d48-4499-a922-2c165388515d",
        "name": "Parse FB Analytics",
        "type": "n8n-nodes-base.code",
        "position": [
          2208,
          1152
        ],
        "disabled": false
      },
      {
        "id": "99092ef4-d603-4826-9d59-a678274f3821",
        "name": "FB Page Overview + Daily",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1840,
          1216
        ],
        "disabled": false
      },
      {
        "id": "d8a7a1a4-05d5-4eb3-bc18-6a19e131e574",
        "name": "IG Account + Daily Insights",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1600,
          2544
        ],
        "disabled": false
      },
      {
        "id": "3ca72fcd-7264-4007-ae8a-04fafa327d95",
        "name": "IG Media + Insights",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1808,
          2432
        ],
        "disabled": false
      },
      {
        "id": "3fa47ea1-d7c9-47a8-b71b-355c53cb338e",
        "name": "Parse IG Analytics",
        "type": "n8n-nodes-base.code",
        "position": [
          2080,
          2352
        ],
        "disabled": false
      },
      {
        "id": "b997e134-1a5e-42c3-8b22-db82c1a01625",
        "name": "Split Comments",
        "type": "n8n-nodes-base.splitOut",
        "position": [
          3408,
          944
        ],
        "disabled": false
      },
      {
        "id": "20e321fc-38f6-4a79-9d1e-93e6ff228c85",
        "name": "Upsert Comments",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          4464,
          1072
        ],
        "disabled": false
      },
      {
        "id": "a77f0575-2655-47b1-9520-eb1846d0a9e3",
        "name": "Threads Followers",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1600,
          2160
        ],
        "disabled": false
      },
      {
        "id": "800ddc9c-12a0-4333-85ff-9541b6d62235",
        "name": "Threads Daily Insights",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1728,
          2016
        ],
        "disabled": false
      },
      {
        "id": "ed2e8675-7116-46ae-a5d0-ba9b7e3dd82f",
        "name": "Threads Posts List",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1840,
          1872
        ],
        "disabled": false
      },
      {
        "id": "b6b10898-2c0d-47a7-80e1-dd2c2702ba2c",
        "name": "Split Threads Posts",
        "type": "n8n-nodes-base.splitOut",
        "position": [
          1952,
          1760
        ],
        "disabled": false
      },
      {
        "id": "3dfb4e26-31a7-40b1-88e3-7a5d5e4e72fc",
        "name": "Threads Post Insights",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          2080,
          1680
        ],
        "disabled": false
      },
      {
        "id": "5a4cade1-3a10-4d26-891d-71976b4e0af4",
        "name": "Threads Post Replies",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          2208,
          1616
        ],
        "disabled": false
      },
      {
        "id": "4aee17a3-8ba5-4d3e-a8b9-6b26d6514b73",
        "name": "Parse Threads Analytics",
        "type": "n8n-nodes-base.code",
        "position": [
          2384,
          1616
        ],
        "disabled": false
      },
      {
        "id": "bc5e9ecb-4772-4319-b887-55318b7187ca",
        "name": "Prepare LI Post URLs",
        "type": "n8n-nodes-base.code",
        "position": [
          3184,
          1232
        ],
        "disabled": false
      },
      {
        "id": "942716aa-18f0-471a-83fd-a3828e367b71",
        "name": "Apify LI Comments",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          3408,
          1232
        ],
        "disabled": false
      },
      {
        "id": "45d995a7-cfe1-4234-abea-9ca7ce4faed5",
        "name": "Parse LI Comments",
        "type": "n8n-nodes-base.code",
        "position": [
          3680,
          1168
        ],
        "disabled": false
      },
      {
        "id": "378047d8-8f33-4ad4-811f-4d8ee83d6a82",
        "name": "Normalize Data",
        "type": "n8n-nodes-base.code",
        "position": [
          2960,
          672
        ],
        "disabled": false
      },
      {
        "id": "0826b790-6c8e-43f1-a63d-28f96e91a4e2",
        "name": "Normalize Comments",
        "type": "n8n-nodes-base.code",
        "position": [
          4080,
          976
        ],
        "disabled": false
      },
      {
        "id": "520e3d22-fd63-4ceb-b4f7-20a7ead38dbf",
        "name": "Merge",
        "type": "n8n-nodes-base.merge",
        "position": [
          4704,
          784
        ],
        "disabled": false
      },
      {
        "id": "c6d78e01-078d-4522-a967-a987983cda61",
        "name": "Build JSON Snapshot",
        "type": "n8n-nodes-base.code",
        "position": [
          5632,
          800
        ],
        "disabled": false
      },
      {
        "id": "706fbaa0-0cc0-48cc-a73c-698973c3b7fd",
        "name": "Convert to File",
        "type": "n8n-nodes-base.convertToFile",
        "position": [
          5856,
          800
        ],
        "disabled": false
      },
      {
        "id": "9fa3b663-f375-4548-8f65-170f3e23c378",
        "name": "Upload file",
        "type": "n8n-nodes-base.googleDrive",
        "position": [
          6080,
          800
        ],
        "disabled": false
      },
      {
        "id": "bc755913-b9dd-468f-927e-17d456743f34",
        "name": "Merge1",
        "type": "n8n-nodes-base.merge",
        "position": [
          2736,
          624
        ],
        "disabled": false
      },
      {
        "id": "7cb01009-0a32-47bb-86fd-2f0c53c2757b",
        "name": "Merge2",
        "type": "n8n-nodes-base.merge",
        "position": [
          3856,
          976
        ],
        "disabled": false
      },
      {
        "id": "2aeecce9-3e46-428d-ae35-d5c2c074a20d",
        "name": "Format Parser Error",
        "type": "n8n-nodes-base.code",
        "position": [
          3904,
          1872
        ],
        "disabled": false
      },
      {
        "id": "e6e494e3-6fbd-47e1-a08e-91a6304d783f",
        "name": "Insert row",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          4048,
          1872
        ],
        "disabled": false
      },
      {
        "id": "a697b941-501f-49a0-90b0-f6dd326b9b33",
        "name": "Apify TT Profile",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1584,
          2928
        ],
        "disabled": false
      },
      {
        "id": "779904b7-d57a-43d7-aaa3-08f851e74089",
        "name": "Parse TikTok Analytics",
        "type": "n8n-nodes-base.code",
        "position": [
          1792,
          2832
        ],
        "disabled": false
      },
      {
        "id": "57f85b51-c1ec-4fd0-8005-67adb879ddfc",
        "name": "Prepare TT Post URLs",
        "type": "n8n-nodes-base.code",
        "position": [
          1984,
          2832
        ],
        "disabled": false
      },
      {
        "id": "bdd70b78-dcfd-4e10-bbd7-922698be911b",
        "name": "Apify TT Comments",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          2144,
          2832
        ],
        "disabled": false
      },
      {
        "id": "5e44048c-c615-492a-8493-228966e7aca1",
        "name": "Parse TT Comments",
        "type": "n8n-nodes-base.code",
        "position": [
          2368,
          2768
        ],
        "disabled": false
      },
      {
        "id": "31576560-d78c-4bef-ac34-b451b10bf83b",
        "name": "Prepare Full Dump",
        "type": "n8n-nodes-base.code",
        "position": [
          4928,
          816
        ],
        "disabled": false
      },
      {
        "id": "8d641cec-5698-43f8-9668-1b7b0478d7cf",
        "name": "Get All Summary",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          5168,
          624
        ],
        "disabled": false
      },
      {
        "id": "130f7386-c0ec-4162-9b6f-303b919b1f02",
        "name": "Get All Daily",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          5168,
          768
        ],
        "disabled": false
      },
      {
        "id": "1a066a94-95fd-446c-b8f2-f84be1ec7abd",
        "name": "Get All Posts",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          5168,
          912
        ],
        "disabled": false
      },
      {
        "id": "47c822d0-3cac-44f8-92d1-b09a2e735748",
        "name": "Get All Comments",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          5168,
          1056
        ],
        "disabled": false
      },
      {
        "id": "dc44e226-eb30-4cc5-8921-8e2a4fe32fc1",
        "name": "Merge Full Dump",
        "type": "n8n-nodes-base.merge",
        "position": [
          5424,
          768
        ],
        "disabled": false
      },
      {
        "id": "d6992fc7-c91b-4773-818a-fad5f516eb15",
        "name": "Webhook",
        "type": "n8n-nodes-base.webhook",
        "position": [
          640,
          2048
        ],
        "disabled": false
      },
      {
        "id": "e01f4bf2-1c7c-4bd7-a833-35f5d8e6618e",
        "name": "Respond to Webhook",
        "type": "n8n-nodes-base.respondToWebhook",
        "position": [
          6304,
          800
        ],
        "disabled": false
      }
    ],
    "connections": {
      "Імпорт аналітики LinkedIn": {
        "main": [
          [
            {
              "node": "Parse Excel",
              "type": "main",
              "index": 0
            },
            {
              "node": "FB Page Posts + Insights",
              "type": "main",
              "index": 0
            },
            {
              "node": "IG Account + Daily Insights",
              "type": "main",
              "index": 0
            },
            {
              "node": "Threads Followers",
              "type": "main",
              "index": 0
            },
            {
              "node": "Apify TT Profile",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Parse Excel": {
        "main": [
          [
            {
              "node": "Python OK?",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Format Parser Error",
              "type": "main",
              "index": 0
            },
            {
              "node": "Python OK?",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Split Daily": {
        "main": [
          [
            {
              "node": "Upsert Daily",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Split Posts": {
        "main": [
          [
            {
              "node": "Upsert Posts",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Upsert Daily": {
        "main": [
          [
            {
              "node": "Merge",
              "type": "main",
              "index": 1
            }
          ]
        ]
      },
      "Python OK?": {
        "main": [
          [
            {
              "node": "Merge1",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Restore File",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Restore File": {
        "main": [
          [
            {
              "node": "ВІДКРИТТЯ",
              "type": "main",
              "index": 0
            },
            {
              "node": "ЗАЛУЧЕННЯ",
              "type": "main",
              "index": 0
            },
            {
              "node": "ПОСЛІДОВНИКИ",
              "type": "main",
              "index": 0
            },
            {
              "node": "НЕЩОДАВНІ ДОПИСИ",
              "type": "main",
              "index": 0
            },
            {
              "node": "НАЙКРАЩІ ДОПИСИ",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "ВІДКРИТТЯ": {
        "main": [
          [
            {
              "node": "Wait All Sheets",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "ЗАЛУЧЕННЯ": {
        "main": [
          [
            {
              "node": "Wait All Sheets",
              "type": "main",
              "index": 1
            }
          ]
        ]
      },
      "ПОСЛІДОВНИКИ": {
        "main": [
          [
            {
              "node": "Wait All Sheets",
              "type": "main",
              "index": 2
            }
          ]
        ]
      },
      "НЕЩОДАВНІ ДОПИСИ": {
        "main": [
          [
            {
              "node": "Wait All Sheets",
              "type": "main",
              "index": 3
            }
          ]
        ]
      },
      "НАЙКРАЩІ ДОПИСИ": {
        "main": [
          [
            {
              "node": "Wait All Sheets",
              "type": "main",
              "index": 4
            }
          ]
        ]
      },
      "Wait All Sheets": {
        "main": [
          [
            {
              "node": "Parse Native",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Parse Native": {
        "main": [
          [
            {
              "node": "Merge1",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "FB Page Posts + Insights": {
        "main": [
          [
            {
              "node": "FB Page Overview + Daily",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Format Parser Error",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Parse FB Analytics": {
        "main": [
          [
            {
              "node": "Merge1",
              "type": "main",
              "index": 1
            }
          ]
        ]
      },
      "FB Page Overview + Daily": {
        "main": [
          [
            {
              "node": "Parse FB Analytics",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Format Parser Error",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "IG Account + Daily Insights": {
        "main": [
          [
            {
              "node": "IG Media + Insights",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Format Parser Error",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "IG Media + Insights": {
        "main": [
          [
            {
              "node": "Parse IG Analytics",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Format Parser Error",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Parse IG Analytics": {
        "main": [
          [
            {
              "node": "Merge1",
              "type": "main",
              "index": 3
            }
          ]
        ]
      },
      "Split Comments": {
        "main": [
          [
            {
              "node": "Merge2",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Format Parser Error",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Threads Followers": {
        "main": [
          [
            {
              "node": "Threads Daily Insights",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Format Parser Error",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Threads Daily Insights": {
        "main": [
          [
            {
              "node": "Threads Posts List",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Format Parser Error",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Threads Posts List": {
        "main": [
          [
            {
              "node": "Split Threads Posts",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Format Parser Error",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Split Threads Posts": {
        "main": [
          [
            {
              "node": "Threads Post Insights",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Threads Post Insights": {
        "main": [
          [
            {
              "node": "Threads Post Replies",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Format Parser Error",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Threads Post Replies": {
        "main": [
          [
            {
              "node": "Parse Threads Analytics",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Format Parser Error",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Parse Threads Analytics": {
        "main": [
          [
            {
              "node": "Merge1",
              "type": "main",
              "index": 2
            }
          ]
        ]
      },
      "Prepare LI Post URLs": {
        "main": [
          [
            {
              "node": "Apify LI Comments",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Apify LI Comments": {
        "main": [
          [
            {
              "node": "Parse LI Comments",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Format Parser Error",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Parse LI Comments": {
        "main": [
          [
            {
              "node": "Merge2",
              "type": "main",
              "index": 1
            }
          ]
        ]
      },
      "Normalize Data": {
        "main": [
          [
            {
              "node": "Save Summary",
              "type": "main",
              "index": 0
            },
            {
              "node": "Split Daily",
              "type": "main",
              "index": 0
            },
            {
              "node": "Split Posts",
              "type": "main",
              "index": 0
            },
            {
              "node": "Split Comments",
              "type": "main",
              "index": 0
            },
            {
              "node": "Prepare LI Post URLs",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Normalize Comments": {
        "main": [
          [
            {
              "node": "Upsert Comments",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Merge": {
        "main": [
          [
            {
              "node": "Prepare Full Dump",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Build JSON Snapshot": {
        "main": [
          [
            {
              "node": "Convert to File",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Convert to File": {
        "main": [
          [
            {
              "node": "Upload file",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Merge1": {
        "main": [
          [
            {
              "node": "Normalize Data",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Merge2": {
        "main": [
          [
            {
              "node": "Normalize Comments",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Format Parser Error": {
        "main": [
          [
            {
              "node": "Insert row",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Apify TT Profile": {
        "main": [
          [
            {
              "node": "Parse TikTok Analytics",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Format Parser Error",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Parse TikTok Analytics": {
        "main": [
          [
            {
              "node": "Merge1",
              "type": "main",
              "index": 4
            },
            {
              "node": "Prepare TT Post URLs",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Prepare TT Post URLs": {
        "main": [
          [
            {
              "node": "Apify TT Comments",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Apify TT Comments": {
        "main": [
          [
            {
              "node": "Parse TT Comments",
              "type": "main",
              "index": 0
            }
          ],
          [
            {
              "node": "Format Parser Error",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Parse TT Comments": {
        "main": [
          [
            {
              "node": "Merge2",
              "type": "main",
              "index": 2
            }
          ]
        ]
      },
      "Save Summary": {
        "main": [
          [
            {
              "node": "Merge",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Upsert Posts": {
        "main": [
          [
            {
              "node": "Merge",
              "type": "main",
              "index": 2
            }
          ]
        ]
      },
      "Upsert Comments": {
        "main": [
          [
            {
              "node": "Merge",
              "type": "main",
              "index": 3
            }
          ]
        ]
      },
      "Prepare Full Dump": {
        "main": [
          [
            {
              "node": "Get All Summary",
              "type": "main",
              "index": 0
            },
            {
              "node": "Get All Daily",
              "type": "main",
              "index": 0
            },
            {
              "node": "Get All Posts",
              "type": "main",
              "index": 0
            },
            {
              "node": "Get All Comments",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Get All Summary": {
        "main": [
          [
            {
              "node": "Merge Full Dump",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Get All Daily": {
        "main": [
          [
            {
              "node": "Merge Full Dump",
              "type": "main",
              "index": 1
            }
          ]
        ]
      },
      "Get All Posts": {
        "main": [
          [
            {
              "node": "Merge Full Dump",
              "type": "main",
              "index": 2
            }
          ]
        ]
      },
      "Get All Comments": {
        "main": [
          [
            {
              "node": "Merge Full Dump",
              "type": "main",
              "index": 3
            }
          ]
        ]
      },
      "Merge Full Dump": {
        "main": [
          [
            {
              "node": "Build JSON Snapshot",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Webhook": {
        "main": [
          [
            {
              "node": "Parse Excel",
              "type": "main",
              "index": 0
            },
            {
              "node": "FB Page Posts + Insights",
              "type": "main",
              "index": 0
            },
            {
              "node": "Threads Followers",
              "type": "main",
              "index": 0
            },
            {
              "node": "IG Account + Daily Insights",
              "type": "main",
              "index": 0
            },
            {
              "node": "Apify TT Profile",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Upload file": {
        "main": [
          [
            {
              "node": "Respond to Webhook",
              "type": "main",
              "index": 0
            }
          ]
        ]
      }
    }
  },
  "sa-wf-live-dashboard": {
    "name": "Social Analytics — Live Dashboard",
    "active": true,
    "nodes": [
      {
        "id": "03b7b241-ca81-4dad-a82a-8dd79c60141a",
        "name": "Webhook",
        "type": "n8n-nodes-base.webhook",
        "position": [
          0,
          160
        ],
        "disabled": false
      },
      {
        "id": "6ceb7018-d77b-46ba-a921-a636f72a4063",
        "name": "Get All Summary",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          224,
          -128
        ],
        "disabled": false
      },
      {
        "id": "c006dfea-41b4-4fdc-a4d6-24bfe3243244",
        "name": "Get All Daily",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          224,
          64
        ],
        "disabled": false
      },
      {
        "id": "7ef1e271-94cf-4990-a6fc-d1f25f6b443b",
        "name": "Get All Posts",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          224,
          256
        ],
        "disabled": false
      },
      {
        "id": "88bd7f4a-a821-40f8-a6a8-21c43c3c3d2d",
        "name": "Get All Comments",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          224,
          448
        ],
        "disabled": false
      },
      {
        "id": "aa2ed047-5bbd-431e-bf18-ffb13d797f3e",
        "name": "Merge Full Dump",
        "type": "n8n-nodes-base.merge",
        "position": [
          448,
          128
        ],
        "disabled": false
      },
      {
        "id": "0ebc6c84-9c3f-43cb-bde8-5dbd8be0d9b2",
        "name": "Build JSON Snapshot",
        "type": "n8n-nodes-base.code",
        "position": [
          672,
          160
        ],
        "disabled": false
      },
      {
        "id": "8c8f7983-5034-4541-a300-4c083642ca1a",
        "name": "Render Dashboard HTML",
        "type": "n8n-nodes-base.code",
        "position": [
          896,
          160
        ],
        "disabled": false
      },
      {
        "id": "978516de-dad1-410f-9cb7-6a330446d4f1",
        "name": "Respond to Webhook",
        "type": "n8n-nodes-base.respondToWebhook",
        "position": [
          1120,
          160
        ],
        "disabled": false
      }
    ],
    "connections": {
      "Webhook": {
        "main": [
          [
            {
              "node": "Get All Summary",
              "type": "main",
              "index": 0
            },
            {
              "node": "Get All Daily",
              "type": "main",
              "index": 0
            },
            {
              "node": "Get All Posts",
              "type": "main",
              "index": 0
            },
            {
              "node": "Get All Comments",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Get All Summary": {
        "main": [
          [
            {
              "node": "Merge Full Dump",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Get All Daily": {
        "main": [
          [
            {
              "node": "Merge Full Dump",
              "type": "main",
              "index": 1
            }
          ]
        ]
      },
      "Get All Posts": {
        "main": [
          [
            {
              "node": "Merge Full Dump",
              "type": "main",
              "index": 2
            }
          ]
        ]
      },
      "Get All Comments": {
        "main": [
          [
            {
              "node": "Merge Full Dump",
              "type": "main",
              "index": 3
            }
          ]
        ]
      },
      "Merge Full Dump": {
        "main": [
          [
            {
              "node": "Build JSON Snapshot",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Build JSON Snapshot": {
        "main": [
          [
            {
              "node": "Render Dashboard HTML",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Render Dashboard HTML": {
        "main": [
          [
            {
              "node": "Respond to Webhook",
              "type": "main",
              "index": 0
            }
          ]
        ]
      }
    }
  }
};

export const SOCIAL_ANALYTICS_SCENES: CaseSceneDescriptor[] = [
  {
    "id": "sa-scene-desktop-ui",
    "kind": "ui-web",
    "titleUk": "Live BI Dashboard (Desktop)",
    "titleEn": "Live BI Dashboard (Desktop)",
    "captionUk": "Реальний живий Zero-Scroll Dark Glassmorphism веб-дашборд, що рендериться прямо з n8n Webhook на базі 4 Data Tables без окремого фронтенд-сервера.",
    "captionEn": "Real live Zero-Scroll Dark Glassmorphism web BI dashboard rendered directly from an n8n Webhook over 4 Data Tables with zero separate frontend hosting.",
    "mediaId": "sa-ui-desktop",
    "n8nWorkflowId": "",
    "hotspots": [
      {
        "id": "hs-sa-1",
        "xPct": 34,
        "yPct": 24,
        "titleUk": "KPI та віральність по 5 платформах",
        "titleEn": "5-Platform KPIs & Virality",
        "noteUk": "Охоплення, підписники, ER та індекс віральності перераховуються автоматично в реальному часі з єдиного JSON v2.1.",
        "noteEn": "Impressions, followers, engagement rate, and virality index computed live from a unified JSON v2.1 BI layer."
      },
      {
        "id": "hs-sa-2",
        "xPct": 68,
        "yPct": 62,
        "titleUk": "Динаміка, формати та топ-контент",
        "titleEn": "Trends, Formats & Top Posts",
        "noteUk": "Порівняння платформ, найкращих днів тижня, ефективності форматів (Відео / Фото) і коментарів зовнішньої аудиторії.",
        "noteEn": "Cross-platform comparison, best publishing weekdays, format efficiency (Video / Image), and external comment tracking."
      }
    ]
  },
  {
    "id": "sa-scene-mobile-ui",
    "kind": "ui-web",
    "titleUk": "Live BI Dashboard (Mobile)",
    "titleEn": "Live BI Dashboard (Mobile)",
    "captionUk": "Адаптивна мобільна версія того самого serverless-дашборду: швидкий огляд метрик 5 соцмереж і топ-постів із телефона без сторонніх BI-ліцензій.",
    "captionEn": "Responsive mobile view of the same serverless dashboard: fast review of 5 social platforms and top posts on mobile without paid BI licenses.",
    "mediaId": "sa-ui-mobile",
    "n8nWorkflowId": "",
    "hotspots": [
      {
        "id": "hs-sa-m1",
        "xPct": 50,
        "yPct": 32,
        "titleUk": "Мобільні KPI-картки",
        "titleEn": "Mobile KPI Cards",
        "noteUk": "Миттєве перемикання між LinkedIn, TikTok, Instagram, Threads та Facebook на одному екрані.",
        "noteEn": "Instant platform switching across LinkedIn, TikTok, Instagram, Threads, and Facebook in one view."
      }
    ]
  },
  {
    "id": "sa-scene-wf-all",
    "kind": "n8n-json",
    "titleUk": "n8n: All Platforms (65 нод)",
    "titleEn": "n8n: All Platforms (65 nodes)",
    "captionUk": "Головний ETL-пайплайн збору 5 соцмереж (LinkedIn Excel/Python + fallback, Meta Graph API для FB/IG/Threads, Apify для TikTok і коментарів) у 4 Data Tables + BI-агрегація JSON v2.1 у Google Drive.",
    "captionEn": "Core 5-platform ETL pipeline (LinkedIn Excel/Python + native fallback, Meta Graph API for FB/IG/Threads, Apify for TikTok & comments) into 4 Data Tables + JSON v2.1 BI export to Google Drive.",
    "mediaId": "",
    "n8nWorkflowId": "sa-wf-all-platforms",
    "hotspots": []
  },
  {
    "id": "sa-scene-wf-dash",
    "kind": "n8n-json",
    "titleUk": "n8n: Live Dashboard (9 нод)",
    "titleEn": "n8n: Live Dashboard (9 nodes)",
    "captionUk": "Serverless BI-бекенд дашборду: один GET Webhook паралельно читає 4 n8n Data Tables, збирає BI-агрегацію та повертає готовий інтерактивний HTML-дашборд.",
    "captionEn": "Serverless BI dashboard backend: a single GET Webhook reads 4 n8n Data Tables in parallel, builds BI aggregations, and responds with a complete interactive HTML dashboard.",
    "mediaId": "",
    "n8nWorkflowId": "sa-wf-live-dashboard",
    "hotspots": []
  }
];
