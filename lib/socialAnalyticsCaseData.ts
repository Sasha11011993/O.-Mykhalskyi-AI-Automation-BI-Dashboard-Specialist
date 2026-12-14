// Auto-generated sanitized snapshot of the 2-workflow (87-node, 6-platform) Social Analytics n8n ecosystem.
// Sanitized, zero PII, 100% real production architecture.
import type { CaseSceneDescriptor } from './caseStudioTypes';
import type { N8nRawWorkflow } from './n8nWorkflowEngine';

export const SOCIAL_ANALYTICS_MEDIA_MAP: Record<string, string> = {
  "sa-ui-desktop": "/assets/cases/social-analytics/dashboard-desktop.jpg",
  "sa-ui-dynamics": "/assets/cases/social-analytics/dashboard-dynamics.jpg",
  "sa-ui-posts": "/assets/cases/social-analytics/dashboard-posts.jpg",
  "sa-ui-comments": "/assets/cases/social-analytics/dashboard-comments.jpg",
  "sa-ui-analytics": "/assets/cases/social-analytics/dashboard-analytics.jpg",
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
          80,
          140
        ],
        "disabled": false
      },
      {
        "id": "c383e4c9-efb8-4216-a810-50fa0aa581d5",
        "name": "Parse Excel",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          440,
          120
        ],
        "disabled": false
      },
      {
        "id": "332a5d0c-1771-43ac-ab66-3778e2cff17e",
        "name": "Save Summary",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          2660,
          120
        ],
        "disabled": false
      },
      {
        "id": "b2434af5-863c-4a4b-bc60-40989d785069",
        "name": "Split Daily",
        "type": "n8n-nodes-base.splitOut",
        "position": [
          2660,
          340
        ],
        "disabled": false
      },
      {
        "id": "f0c0c249-04cd-4745-a716-de476e2a36b4",
        "name": "Upsert Daily",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          2940,
          340
        ],
        "disabled": false
      },
      {
        "id": "c82d9617-6329-49b1-a90c-0ea4a893acb8",
        "name": "Split Posts",
        "type": "n8n-nodes-base.splitOut",
        "position": [
          2660,
          560
        ],
        "disabled": false
      },
      {
        "id": "464d6eaf-1ac5-4a38-a225-c5b725636aa2",
        "name": "Upsert Posts",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          2940,
          560
        ],
        "disabled": false
      },
      {
        "id": "da768acf-ae6c-423c-b955-722ca7fca9a0",
        "name": "Python OK?",
        "type": "n8n-nodes-base.if",
        "position": [
          680,
          120
        ],
        "disabled": false
      },
      {
        "id": "b9f86295-0ff7-4c3a-be74-4d28139a9d78",
        "name": "Restore File",
        "type": "n8n-nodes-base.code",
        "position": [
          920,
          420
        ],
        "disabled": false
      },
      {
        "id": "e4224e6c-349f-4560-a5f7-3f1d70290c14",
        "name": "ВІДКРИТТЯ",
        "type": "n8n-nodes-base.extractFromFile",
        "position": [
          1180,
          140
        ],
        "disabled": false
      },
      {
        "id": "2e6878b9-418a-4ba2-b89b-8f4652198a32",
        "name": "ЗАЛУЧЕННЯ",
        "type": "n8n-nodes-base.extractFromFile",
        "position": [
          1180,
          280
        ],
        "disabled": false
      },
      {
        "id": "1b25b77f-aa81-4b0e-bbb7-3cd0120cc965",
        "name": "ПОСЛІДОВНИКИ",
        "type": "n8n-nodes-base.extractFromFile",
        "position": [
          1180,
          420
        ],
        "disabled": false
      },
      {
        "id": "b752e46f-97a6-4eed-bb8c-c20c3a8dca77",
        "name": "НЕЩОДАВНІ ДОПИСИ",
        "type": "n8n-nodes-base.extractFromFile",
        "position": [
          1180,
          560
        ],
        "disabled": false
      },
      {
        "id": "64641ff6-6f9f-43d3-b4d5-7d35dac77f58",
        "name": "НАЙКРАЩІ ДОПИСИ",
        "type": "n8n-nodes-base.extractFromFile",
        "position": [
          1180,
          700
        ],
        "disabled": false
      },
      {
        "id": "372180d5-12f3-4137-9b2d-761447b9d89b",
        "name": "Wait All Sheets",
        "type": "n8n-nodes-base.merge",
        "position": [
          1460,
          420
        ],
        "disabled": false
      },
      {
        "id": "968dcb9e-c56c-4807-b683-d28838e28307",
        "name": "Parse Native",
        "type": "n8n-nodes-base.code",
        "position": [
          1720,
          420
        ],
        "disabled": false
      },
      {
        "id": "66b5593c-9301-4da2-9234-d9d7702ae832",
        "name": "FB Page Posts + Insights",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          520,
          1020
        ],
        "disabled": false
      },
      {
        "id": "33d583c8-4d48-4499-a922-2c165388515d",
        "name": "Parse FB Analytics",
        "type": "n8n-nodes-base.code",
        "position": [
          1360,
          1020
        ],
        "disabled": false
      },
      {
        "id": "99092ef4-d603-4826-9d59-a678274f3821",
        "name": "FB Page Overview + Daily",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          940,
          1020
        ],
        "disabled": false
      },
      {
        "id": "d8a7a1a4-05d5-4eb3-bc18-6a19e131e574",
        "name": "IG Account + Daily Insights",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          520,
          1620
        ],
        "disabled": false
      },
      {
        "id": "3ca72fcd-7264-4007-ae8a-04fafa327d95",
        "name": "IG Media + Insights",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          940,
          1620
        ],
        "disabled": false
      },
      {
        "id": "3fa47ea1-d7c9-47a8-b71b-355c53cb338e",
        "name": "Parse IG Analytics",
        "type": "n8n-nodes-base.code",
        "position": [
          1360,
          1620
        ],
        "disabled": false
      },
      {
        "id": "b997e134-1a5e-42c3-8b22-db82c1a01625",
        "name": "Split Comments",
        "type": "n8n-nodes-base.splitOut",
        "position": [
          2660,
          780
        ],
        "disabled": false
      },
      {
        "id": "20e321fc-38f6-4a79-9d1e-93e6ff228c85",
        "name": "Upsert Comments",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          3480,
          880
        ],
        "disabled": false
      },
      {
        "id": "a77f0575-2655-47b1-9520-eb1846d0a9e3",
        "name": "Threads Followers",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          440,
          1320
        ],
        "disabled": false
      },
      {
        "id": "800ddc9c-12a0-4333-85ff-9541b6d62235",
        "name": "Threads Daily Insights",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          650,
          1320
        ],
        "disabled": false
      },
      {
        "id": "ed2e8675-7116-46ae-a5d0-ba9b7e3dd82f",
        "name": "Threads Posts List",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          860,
          1320
        ],
        "disabled": false
      },
      {
        "id": "b6b10898-2c0d-47a7-80e1-dd2c2702ba2c",
        "name": "Split Threads Posts",
        "type": "n8n-nodes-base.splitOut",
        "position": [
          1070,
          1320
        ],
        "disabled": false
      },
      {
        "id": "3dfb4e26-31a7-40b1-88e3-7a5d5e4e72fc",
        "name": "Threads Post Insights",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1280,
          1320
        ],
        "disabled": false
      },
      {
        "id": "5a4cade1-3a10-4d26-891d-71976b4e0af4",
        "name": "Threads Post Replies",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1490,
          1320
        ],
        "disabled": false
      },
      {
        "id": "4aee17a3-8ba5-4d3e-a8b9-6b26d6514b73",
        "name": "Parse Threads Analytics",
        "type": "n8n-nodes-base.code",
        "position": [
          1720,
          1320
        ],
        "disabled": false
      },
      {
        "id": "bc5e9ecb-4772-4319-b887-55318b7187ca",
        "name": "Prepare LI Post URLs",
        "type": "n8n-nodes-base.code",
        "position": [
          2520,
          1040
        ],
        "disabled": false
      },
      {
        "id": "942716aa-18f0-471a-83fd-a3828e367b71",
        "name": "Apify LI Comments",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          2740,
          1040
        ],
        "disabled": false
      },
      {
        "id": "45d995a7-cfe1-4234-abea-9ca7ce4faed5",
        "name": "Parse LI Comments",
        "type": "n8n-nodes-base.code",
        "position": [
          2960,
          1040
        ],
        "disabled": false
      },
      {
        "id": "378047d8-8f33-4ad4-811f-4d8ee83d6a82",
        "name": "Normalize Data",
        "type": "n8n-nodes-base.code",
        "position": [
          2360,
          480
        ],
        "disabled": false
      },
      {
        "id": "0826b790-6c8e-43f1-a63d-28f96e91a4e2",
        "name": "Normalize Comments",
        "type": "n8n-nodes-base.code",
        "position": [
          3300,
          880
        ],
        "disabled": false
      },
      {
        "id": "58005bc3-d37f-4cb6-9065-5fc67c69b664",
        "name": "Sticky Note",
        "type": "n8n-nodes-base.stickyNote",
        "position": [
          380,
          -60
        ],
        "disabled": false
      },
      {
        "id": "520e3d22-fd63-4ceb-b4f7-20a7ead38dbf",
        "name": "Merge",
        "type": "n8n-nodes-base.merge",
        "position": [
          3760,
          480
        ],
        "disabled": false
      },
      {
        "id": "c6d78e01-078d-4522-a967-a987983cda61",
        "name": "Build JSON Snapshot",
        "type": "n8n-nodes-base.code",
        "position": [
          4680,
          480
        ],
        "disabled": false
      },
      {
        "id": "706fbaa0-0cc0-48cc-a73c-698973c3b7fd",
        "name": "Convert to File",
        "type": "n8n-nodes-base.convertToFile",
        "position": [
          4900,
          480
        ],
        "disabled": false
      },
      {
        "id": "9fa3b663-f375-4548-8f65-170f3e23c378",
        "name": "Upload file",
        "type": "n8n-nodes-base.googleDrive",
        "position": [
          5120,
          480
        ],
        "disabled": false
      },
      {
        "id": "bc755913-b9dd-468f-927e-17d456743f34",
        "name": "Merge1",
        "type": "n8n-nodes-base.merge",
        "position": [
          2120,
          480
        ],
        "disabled": false
      },
      {
        "id": "7cb01009-0a32-47bb-86fd-2f0c53c2757b",
        "name": "Merge2",
        "type": "n8n-nodes-base.merge",
        "position": [
          3120,
          880
        ],
        "disabled": false
      },
      {
        "id": "5962e706-d073-4733-81aa-ee6bbc141c02",
        "name": "Sticky Note1",
        "type": "n8n-nodes-base.stickyNote",
        "position": [
          2060,
          -60
        ],
        "disabled": false
      },
      {
        "id": "2aeecce9-3e46-428d-ae35-d5c2c074a20d",
        "name": "Format Parser Error",
        "type": "n8n-nodes-base.code",
        "position": [
          2180,
          1460
        ],
        "disabled": false
      },
      {
        "id": "e6e494e3-6fbd-47e1-a08e-91a6304d783f",
        "name": "Insert row",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          2480,
          1460
        ],
        "disabled": false
      },
      {
        "id": "db916986-1d3e-486d-8fcf-0374d6683329",
        "name": "Sticky Note2",
        "type": "n8n-nodes-base.stickyNote",
        "position": [
          380,
          920
        ],
        "disabled": false
      },
      {
        "id": "5a5ffac3-4b48-4328-85fc-74eefa680ce2",
        "name": "Sticky Note3",
        "type": "n8n-nodes-base.stickyNote",
        "position": [
          380,
          1220
        ],
        "disabled": false
      },
      {
        "id": "e046206c-ea54-439b-a977-0c03b892e98a",
        "name": "Sticky Note4",
        "type": "n8n-nodes-base.stickyNote",
        "position": [
          380,
          1520
        ],
        "disabled": false
      },
      {
        "id": "bd621fb7-db99-4d50-8401-f75125503e1c",
        "name": "Sticky Note5",
        "type": "n8n-nodes-base.stickyNote",
        "position": [
          2060,
          1340
        ],
        "disabled": false
      },
      {
        "id": "8677527b-ff09-470c-a1db-d98881d5ea50",
        "name": "Sticky Note6",
        "type": "n8n-nodes-base.stickyNote",
        "position": [
          3700,
          -60
        ],
        "disabled": false
      },
      {
        "id": "a697b941-501f-49a0-90b0-f6dd326b9b33",
        "name": "Apify TT Profile",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          460,
          1920
        ],
        "disabled": false
      },
      {
        "id": "779904b7-d57a-43d7-aaa3-08f851e74089",
        "name": "Parse TikTok Analytics",
        "type": "n8n-nodes-base.code",
        "position": [
          770,
          1920
        ],
        "disabled": false
      },
      {
        "id": "57f85b51-c1ec-4fd0-8005-67adb879ddfc",
        "name": "Prepare TT Post URLs",
        "type": "n8n-nodes-base.code",
        "position": [
          1080,
          1920
        ],
        "disabled": false
      },
      {
        "id": "bdd70b78-dcfd-4e10-bbd7-922698be911b",
        "name": "Apify TT Comments",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1390,
          1920
        ],
        "disabled": false
      },
      {
        "id": "5e44048c-c615-492a-8493-228966e7aca1",
        "name": "Parse TT Comments",
        "type": "n8n-nodes-base.code",
        "position": [
          1700,
          1920
        ],
        "disabled": false
      },
      {
        "id": "da7e084c-4cc3-474d-8816-390bb9629749",
        "name": "Sticky Note7",
        "type": "n8n-nodes-base.stickyNote",
        "position": [
          380,
          1820
        ],
        "disabled": false
      },
      {
        "id": "31576560-d78c-4bef-ac34-b451b10bf83b",
        "name": "Prepare Full Dump",
        "type": "n8n-nodes-base.code",
        "position": [
          3980,
          480
        ],
        "disabled": false
      },
      {
        "id": "8d641cec-5698-43f8-9668-1b7b0478d7cf",
        "name": "Get All Summary",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          4220,
          240
        ],
        "disabled": false
      },
      {
        "id": "130f7386-c0ec-4162-9b6f-303b919b1f02",
        "name": "Get All Daily",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          4220,
          400
        ],
        "disabled": false
      },
      {
        "id": "1a066a94-95fd-446c-b8f2-f84be1ec7abd",
        "name": "Get All Posts",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          4220,
          560
        ],
        "disabled": false
      },
      {
        "id": "47c822d0-3cac-44f8-92d1-b09a2e735748",
        "name": "Get All Comments",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          4220,
          720
        ],
        "disabled": false
      },
      {
        "id": "dc44e226-eb30-4cc5-8921-8e2a4fe32fc1",
        "name": "Merge Full Dump",
        "type": "n8n-nodes-base.merge",
        "position": [
          4460,
          480
        ],
        "disabled": false
      },
      {
        "id": "d6992fc7-c91b-4773-818a-fad5f516eb15",
        "name": "Webhook",
        "type": "n8n-nodes-base.webhook",
        "position": [
          80,
          340
        ],
        "disabled": false
      },
      {
        "id": "e01f4bf2-1c7c-4bd7-a833-35f5d8e6618e",
        "name": "Respond to Webhook",
        "type": "n8n-nodes-base.respondToWebhook",
        "position": [
          5340,
          480
        ],
        "disabled": false
      },
      {
        "id": "sticky-sa-hero",
        "name": "Sticky Note — Hero Banner",
        "type": "n8n-nodes-base.stickyNote",
        "position": [
          -40,
          -280
        ],
        "disabled": false
      },
      {
        "id": "sticky-sa-triggers",
        "name": "Sticky Note — 1. Triggers",
        "type": "n8n-nodes-base.stickyNote",
        "position": [
          -40,
          -60
        ],
        "disabled": false
      },
      {
        "id": "2001af98-8767-49f3-86b5-bae2ecda5d98",
        "name": "Sticky Note — 7. YouTube",
        "type": "n8n-nodes-base.stickyNote",
        "position": [
          380,
          2120
        ],
        "disabled": false
      },
      {
        "id": "5477df5c-d975-4b29-b082-b39fba05bb43",
        "name": "YT Channel Info",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          460,
          2220
        ],
        "disabled": false
      },
      {
        "id": "284d527f-bddd-4914-af0a-bce1864704d4",
        "name": "YT Daily Analytics",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          720,
          2220
        ],
        "disabled": false
      },
      {
        "id": "2ff063fb-6987-4a4f-9f27-d911ecec0ecb",
        "name": "YT Playlist Videos",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          980,
          2220
        ],
        "disabled": false
      },
      {
        "id": "e7cb445b-cd63-4cc9-b9df-b02a4718dbe5",
        "name": "YT Videos Details",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1240,
          2220
        ],
        "disabled": false
      },
      {
        "id": "52e9f5dc-cf89-45b3-959c-d12bf983deef",
        "name": "YT Channel Comments",
        "type": "n8n-nodes-base.httpRequest",
        "position": [
          1500,
          2220
        ],
        "disabled": false
      },
      {
        "id": "d236dc1b-a738-4e96-b499-7310ba033443",
        "name": "Parse YouTube Analytics",
        "type": "n8n-nodes-base.code",
        "position": [
          1760,
          2220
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
            },
            {
              "node": "YT Channel Info",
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
            },
            {
              "node": "YT Channel Info",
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
      },
      "YT Channel Info": {
        "main": [
          [
            {
              "node": "YT Daily Analytics",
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
      "YT Daily Analytics": {
        "main": [
          [
            {
              "node": "YT Playlist Videos",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "YT Playlist Videos": {
        "main": [
          [
            {
              "node": "YT Videos Details",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "YT Videos Details": {
        "main": [
          [
            {
              "node": "YT Channel Comments",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "YT Channel Comments": {
        "main": [
          [
            {
              "node": "Parse YouTube Analytics",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "Parse YouTube Analytics": {
        "main": [
          [
            {
              "node": "Merge1",
              "type": "main",
              "index": 5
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
          40,
          260
        ],
        "disabled": false
      },
      {
        "id": "0ebc6c84-9c3f-43cb-bde8-5dbd8be0d9b2",
        "name": "Build JSON Snapshot",
        "type": "n8n-nodes-base.code",
        "position": [
          960,
          260
        ],
        "disabled": false
      },
      {
        "id": "6ceb7018-d77b-46ba-a921-a636f72a4063",
        "name": "Get All Summary",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          380,
          50
        ],
        "disabled": false
      },
      {
        "id": "c006dfea-41b4-4fdc-a4d6-24bfe3243244",
        "name": "Get All Daily",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          380,
          190
        ],
        "disabled": false
      },
      {
        "id": "7ef1e271-94cf-4990-a6fc-d1f25f6b443b",
        "name": "Get All Posts",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          380,
          330
        ],
        "disabled": false
      },
      {
        "id": "88bd7f4a-a821-40f8-a6a8-21c43c3c3d2d",
        "name": "Get All Comments",
        "type": "n8n-nodes-base.dataTable",
        "position": [
          380,
          470
        ],
        "disabled": false
      },
      {
        "id": "aa2ed047-5bbd-431e-bf18-ffb13d797f3e",
        "name": "Merge Full Dump",
        "type": "n8n-nodes-base.merge",
        "position": [
          700,
          260
        ],
        "disabled": false
      },
      {
        "id": "8c8f7983-5034-4541-a300-4c083642ca1a",
        "name": "Render Dashboard HTML",
        "type": "n8n-nodes-base.code",
        "position": [
          1220,
          260
        ],
        "disabled": false
      },
      {
        "id": "978516de-dad1-410f-9cb7-6a330446d4f1",
        "name": "Respond to Webhook",
        "type": "n8n-nodes-base.respondToWebhook",
        "position": [
          1480,
          260
        ],
        "disabled": false
      },
      {
        "id": "sticky-ld-hero",
        "name": "Sticky Note — Hero Banner",
        "type": "n8n-nodes-base.stickyNote",
        "position": [
          -60,
          -280
        ],
        "disabled": false
      },
      {
        "id": "sticky-ld-1",
        "name": "Sticky Note — 1. Trigger",
        "type": "n8n-nodes-base.stickyNote",
        "position": [
          -60,
          -80
        ],
        "disabled": false
      },
      {
        "id": "sticky-ld-2",
        "name": "Sticky Note — 2. Data Fetch",
        "type": "n8n-nodes-base.stickyNote",
        "position": [
          260,
          -80
        ],
        "disabled": false
      },
      {
        "id": "sticky-ld-3",
        "name": "Sticky Note — 3. Render BI",
        "type": "n8n-nodes-base.stickyNote",
        "position": [
          620,
          -80
        ],
        "disabled": false
      }
    ],
    "connections": {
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
    "titleUk": "1. Огляд — пульс 6 соцмереж",
    "titleEn": "1. Overview — 6-Platform Pulse",
    "captionUk": "Головний Zero-Scroll Glassmorphism-екран: 4 KPI-картки, зріз по лідерах, порівняння всіх 6 платформ (LinkedIn, Facebook, Instagram, Threads, TikTok, YouTube), кнопка «Оновити дані» в 1 клік та робота як Telegram Mini App.",
    "captionEn": "Main Zero-Scroll Glassmorphism view: 4 KPI cards, top-3 leaders, 6-platform comparison (LinkedIn, Facebook, Instagram, Threads, TikTok, YouTube), 1-click Refresh with live timer, and native Telegram Mini App support.",
    "mediaId": "sa-ui-desktop",
    "n8nWorkflowId": "",
    "hotspots": [
      {
        "id": "hs-sa-1",
        "xPct": 84,
        "yPct": 5,
        "titleUk": "Оновлення в 1 клік + перемикач теми",
        "titleEn": "1-Click Refresh + Theme Toggle",
        "noteUk": "Кнопка «Оновити дані» запускає паралельний збір із 6 соцмереж із живим таймером прогресу та автобекапом JSON у Google Диск.",
        "noteEn": "The Refresh button triggers parallel ingestion across all 6 platforms with a live progress timer and automatic Google Drive JSON backup."
      },
      {
        "id": "hs-sa-2",
        "xPct": 78,
        "yPct": 58,
        "titleUk": "Рейтинг 6 платформ (включно з YouTube)",
        "titleEn": "6-Platform Ranking (incl. YouTube)",
        "noteUk": "Частка охоплення, підписники та ER% по TikTok, Instagram, LinkedIn, Threads, Facebook і YouTube. Клік миттєво фільтрує весь дашборд.",
        "noteEn": "Reach share, followers, and ER% across TikTok, Instagram, LinkedIn, Threads, Facebook, and YouTube. Clicking any row filters the entire BI dashboard."
      }
    ]
  },
  {
    "id": "sa-scene-dynamics-ui",
    "kind": "ui-web",
    "titleUk": "2. Динаміка — тренди у часі",
    "titleEn": "2. Dynamics — Growth Over Time",
    "captionUk": "Два режими перегляду («Щоденна активність» та «Історія профілів»), перемикання метрик (Перегляди / Охоплення / Залучення / Нові підписники) та автопідсумки періоду.",
    "captionEn": "Dual-mode trend explorer (Daily Activity & Profile Snapshots) with instant metric toggles (Views / Reach / Engagement / New Followers) and period summaries.",
    "mediaId": "sa-ui-dynamics",
    "n8nWorkflowId": "",
    "hotspots": [
      {
        "id": "hs-sa-dyn-1",
        "xPct": 48,
        "yPct": 55,
        "titleUk": "Мультиплатформна крива росту",
        "titleEn": "Multi-Platform Growth Curve",
        "noteUk": "Порівняння пікових днів по всіх 6 каналах на одному графіку або фільтрація окремої соцмережі за 7 / 30 / 90 днів.",
        "noteEn": "Compare peak days across all 6 networks on one chart or drill into a single channel for 7 / 30 / 90 days."
      }
    ]
  },
  {
    "id": "sa-scene-posts-ui",
    "kind": "ui-web",
    "titleUk": "3. Публікації — Shorts vs Відео",
    "titleEn": "3. Posts — Shorts vs Long Video",
    "captionUk": "Єдиний каталог усіх постів із 6 платформ: авто-розподіл YouTube Shorts, Відео, Reels, Каруселей і Фото, картка «Лідер вибірки» та прямі посилання на оригінали.",
    "captionEn": "Unified content catalog across all 6 platforms with automatic format classification (YouTube Shorts, Video, Reels, Carousels, Images), Top Post card, and direct links.",
    "mediaId": "sa-ui-posts",
    "n8nWorkflowId": "",
    "hotspots": [
      {
        "id": "hs-sa-posts-1",
        "xPct": 22,
        "yPct": 30,
        "titleUk": "Авто-розділення YouTube Shorts і Відео",
        "titleEn": "Auto YouTube Shorts vs Video Split",
        "noteUk": "Система автоматично розрізняє YouTube Shorts та довгі відео й дозволяє порівнювати їхню віддачу поруч із TikTok та Reels.",
        "noteEn": "Automatically separates YouTube Shorts from long-form videos so you can benchmark them alongside TikTok and Reels."
      }
    ]
  },
  {
    "id": "sa-scene-comments-ui",
    "kind": "ui-web",
    "titleUk": "4. Коментарі — «Сховати мої»",
    "titleEn": "4. Comments — Hide My Replies",
    "captionUk": "Єдина стрічка коментарів із усіх підключених соцмереж із пошуком, сортуванням та кнопкою «Сховати мої», щоб миттєво бачити звернення потенційних клієнтів.",
    "captionEn": "Unified cross-platform comment inbox with search, sorting, and a 1-click 'Hide my replies' filter so real audience and lead questions never get missed.",
    "mediaId": "sa-ui-comments",
    "n8nWorkflowId": "",
    "hotspots": [
      {
        "id": "hs-sa-comm-1",
        "xPct": 28,
        "yPct": 16,
        "titleUk": "Фільтр «Сховати мої»",
        "titleEn": "'Hide My Replies' Filter",
        "noteUk": "Одним кліком прибирає власні відповіді автора, залишаючи виключно живі коментарі підписників та потенційних клієнтів.",
        "noteEn": "Filters out the author's own replies in one click, surfacing only external audience feedback and lead inquiries."
      }
    ]
  },
  {
    "id": "sa-scene-analytics-ui",
    "kind": "ui-web",
    "titleUk": "5. Аналітика — Матриця та інсайти",
    "titleEn": "5. Analytics — Matrix & Insights",
    "captionUk": "Індекс віральності, найкращий день тижня, Матриця «Охоплення × ER%», 4 авто-інсайти зрозумілою мовою та кнопка «Копіювати звіт» у Telegram за 1 клік.",
    "captionEn": "Virality index, best publishing weekday, Reach × ER% matrix, 4 plain-language auto-insights, and 1-click 'Copy Report' for Telegram or team chats.",
    "mediaId": "sa-ui-analytics",
    "n8nWorkflowId": "",
    "hotspots": [
      {
        "id": "hs-sa-an-1",
        "xPct": 50,
        "yPct": 52,
        "titleUk": "Матриця «Охоплення × ER%»",
        "titleEn": "Reach × ER% Matrix",
        "noteUk": "Наочна карта ефективності всіх 6 каналів одночасно: де максимальне охоплення, а де найсильніша реакція аудиторії.",
        "noteEn": "Visual scatter map across all 6 channels showing reach drivers versus highest-engagement networks."
      },
      {
        "id": "hs-sa-an-2",
        "xPct": 84,
        "yPct": 45,
        "titleUk": "Авто-інсайти + «Копіювати звіт»",
        "titleEn": "Auto-Insights + Copy Report",
        "noteUk": "4 автоматичні бізнес-висновки та готове текстове зведення, яке копіюється в буфер обміну однією кнопкою.",
        "noteEn": "4 automated takeaways plus a ready-to-share text digest copied to clipboard in one click."
      }
    ]
  },
  {
    "id": "sa-scene-wf-all",
    "kind": "n8n-json",
    "titleUk": "n8n: All Platforms (74 ноди)",
    "titleEn": "n8n: All Platforms (74 nodes)",
    "captionUk": "Головний ETL-пайплайн збору 6 соцмереж (LinkedIn Excel/Python + fallback, Meta Graph API для FB/IG/Threads, Apify для TikTok і коментарів, YouTube Data API v3 + Analytics API) у 4 n8n Data Tables + BI-звіт JSON v2.1 у Google Drive.",
    "captionEn": "Core 6-platform ETL pipeline (LinkedIn Excel/Python + fallback, Meta Graph API for FB/IG/Threads, Apify for TikTok & comments, YouTube Data API v3 + Analytics API) into 4 n8n Data Tables + JSON v2.1 backup to Google Drive.",
    "mediaId": "",
    "n8nWorkflowId": "sa-wf-all-platforms",
    "hotspots": []
  },
  {
    "id": "sa-scene-wf-dash",
    "kind": "n8n-json",
    "titleUk": "n8n: Live Dashboard (13 нод)",
    "titleEn": "n8n: Live Dashboard (13 nodes)",
    "captionUk": "Serverless BI-бекенд дашборда: один GET Webhook паралельно читає 4 n8n Data Tables, будує BI-агрегацію та віддає інтерактивний 5-вкладочний Glassmorphism-дашборд (Web + Telegram Mini App).",
    "captionEn": "Serverless BI dashboard backend: a single GET Webhook reads 4 n8n Data Tables in parallel, builds BI aggregations, and serves the interactive 5-tab Glassmorphism dashboard (Web + Telegram Mini App).",
    "mediaId": "",
    "n8nWorkflowId": "sa-wf-live-dashboard",
    "hotspots": []
  }
];
