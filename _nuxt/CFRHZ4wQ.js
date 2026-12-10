//# allFunctionsCalledOnLoad
import{t as e}from"./CTS2Xr3R.js";var t=`{
  "osd_version": "1.0",
  "definition": {
    "scale_info": {
      "name": "广泛性焦虑量表（中国大陆简体中文）",
      "code": "GAD7",
      "description": "过去两周的焦虑症状频度。使用 PHQ Screeners 的中国大陆简体中文表单。",
      "citation": "Spitzer RL, Kroenke K, Williams JBW, Löwe B. A Brief Measure for Assessing Generalized Anxiety Disorder: The GAD-7. Arch Intern Med. 2006;166(10):1092–1097. 本量表开发获得 Pfizer Inc. 教育基金支持。简体中文版：https://projectteachny.org/app/uploads/2022/07/GAD7_Simplified-Chinese-for-Mainland-China.pdf",
      "license": "No permission required to reproduce, translate, display, or distribute.",
      "version": "1.0",
      "url": "https://doi.org/10.1001/archinte.166.10.1092"
    },
    "likert_options": {
      "points": 4,
      "min": 0,
      "max": 3,
      "labels": ["choice0", "choice1", "choice2", "choice3"]
    },
    "dimensions": [{ "id": "anxiety", "name": "焦虑症状" }],
    "items": [
      { "id": "instructions", "type": "inst", "text_key": "instructions" },
      { "id": "gad1", "type": "likert", "text_key": "gad1" },
      { "id": "gad2", "type": "likert", "text_key": "gad2" },
      { "id": "gad3", "type": "likert", "text_key": "gad3" },
      { "id": "gad4", "type": "likert", "text_key": "gad4" },
      { "id": "gad5", "type": "likert", "text_key": "gad5" },
      { "id": "gad6", "type": "likert", "text_key": "gad6" },
      { "id": "gad7", "type": "likert", "text_key": "gad7" }
    ],
    "scoring": {
      "anxiety": {
        "method": "sum_coded",
        "items": ["gad1", "gad2", "gad3", "gad4", "gad5", "gad6", "gad7"],
        "norms": {
          "thresholds": [
            { "min": 0, "max": 4, "label": "焦虑症状较少" },
            { "min": 5, "max": 9, "label": "轻度焦虑症状" },
            { "min": 10, "max": 14, "label": "中度焦虑症状" },
            { "min": 15, "max": 21, "label": "重度焦虑症状" }
          ]
        }
      }
    }
  },
  "translations": {
    "zh": {
      "instructions": "在过去两周，您经常受到以下问题的困扰吗？",
      "choice0": "从来没有",
      "choice1": "有几天",
      "choice2": "刚超过一半天数",
      "choice3": "接近每天",
      "gad1": "感觉心神不安、焦虑或高度紧张",
      "gad2": "不能停止或控制担心",
      "gad3": "为各种各样的事情过度担心",
      "gad4": "难以放松",
      "gad5": "非常不安静以至于难以坐定",
      "gad6": "变得易恼火或易急躁",
      "gad7": "害怕发生可怕的事情"
    }
  },
  "x-psychoscale": {
    "scaleId": "gad-7",
    "versionId": "gad-7-zh-cn",
    "locale": "zh",
    "edition": "PHQ Screeners · 中国大陆简体中文版",
    "rights": "采用 PHQ Screeners 的大陆简体表单。原表单注明复制、翻译、展示和分发无需许可。",
    "allowRedistribution": true,
    "sources": [
      { "label": "中国大陆简体中文版（Project TEACH 存档）", "url": "https://projectteachny.org/app/uploads/2022/07/GAD7_Simplified-Chinese-for-Mainland-China.pdf" },
      { "label": "PHQ 与 GAD-7 使用手册", "url": "https://www.hss.gov.nt.ca/professionals/sites/professionals/files/resources/instruction-manual-phq-scoring.pdf#page=6" }
    ],
    "outcome": {
      "dimension": "anxiety",
      "maximum": 21,
      "method": "将七题的选项分数相加，每题 0 到 3 分，总分 0 到 21 分。",
      "direction": "分数越高，表示过去两周报告的焦虑症状越频繁。常用分界点为 5、10 和 15 分。",
      "interpretations": {
        "焦虑症状较少": {
          "description": "根据这次作答，量表所涵盖的焦虑症状在过去两周出现较少。",
          "nextStep": "如果仍有持续困扰或生活受到影响，可以把具体情境和感受记录下来，必要时与专业人员沟通。"
        },
        "轻度焦虑症状": {
          "description": "根据使用手册的分级，这次得分落在轻度焦虑症状范围。",
          "nextStep": "可以留意担心通常在什么情况下出现。如果持续困扰你，可以向医生或心理健康专业人员咨询。"
        },
        "中度焦虑症状": {
          "description": "根据使用手册的分级，这次得分落在中度焦虑症状范围。",
          "nextStep": "手册建议从 10 分起考虑进一步评估。可以和医生或心理健康专业人员讨论近期的困扰。"
        },
        "重度焦虑症状": {
          "description": "根据使用手册的分级，这次得分落在重度焦虑症状范围。",
          "nextStep": "建议尽早和医生或心理健康专业人员联系，可以带上这次结果，说明它对日常生活的影响。"
        }
      }
    }
  }
}
`,n=`{
  "osd_version": "1.0",
  "definition": {
    "scale_info": {
      "name": "一般自我效能感量表（繁体中文）",
      "code": "GSE",
      "description": "以繁体中文了解面对挑战、变化和难题时的自我效能感。",
      "citation": "Schwarzer, R., & Jerusalem, M. (1995). Generalized Self-Efficacy scale. In J. Weinman, S. Wright, & M. Johnston (Eds.), Measures in health psychology: A user's portfolio. Causal and control beliefs (pp. 35–37). Windsor, UK: NFER-NELSON. Chinese adaptation: Zhang & Schwarzer (1995). OSD source: OpenScales, https://openscales.net/scale.php?code=GSE",
      "license": "CC BY 4.0",
      "version": "1.0",
      "url": "https://openscales.net/scale.php?code=GSE"
    },
    "implementation": {
      "author": "OpenScales Project; adapted by PsychoScale",
      "license": "CC BY 4.0",
      "license_url": "https://creativecommons.org/licenses/by/4.0/",
      "notes": "取 OpenScales 的 CC BY 4.0 版 GSE 的繁体中文文本，保留该版本的题序、选项与计分，另加网站作答指引与结果解释。OpenScales 记录的作者授权日期为 2026 年 6 月。"
    },
    "likert_options": {
      "points": 4,
      "min": 1,
      "max": 4,
      "labels": ["gse_r1", "gse_r2", "gse_r3", "gse_r4"]
    },
    "dimensions": [{ "id": "self_efficacy", "name": "一般自我效能感" }],
    "items": [
      { "id": "instructions", "type": "inst", "text_key": "instructions" },
      { "id": "gse1", "type": "likert", "text_key": "gse1" },
      { "id": "gse2", "type": "likert", "text_key": "gse2" },
      { "id": "gse3", "type": "likert", "text_key": "gse3" },
      { "id": "gse4", "type": "likert", "text_key": "gse4" },
      { "id": "gse5", "type": "likert", "text_key": "gse5" },
      { "id": "gse6", "type": "likert", "text_key": "gse6" },
      { "id": "gse7", "type": "likert", "text_key": "gse7" },
      { "id": "gse8", "type": "likert", "text_key": "gse8" },
      { "id": "gse9", "type": "likert", "text_key": "gse9" },
      { "id": "gse10", "type": "likert", "text_key": "gse10" }
    ],
    "scoring": {
      "self_efficacy": {
        "method": "sum_coded",
        "items": ["gse1", "gse2", "gse3", "gse4", "gse5", "gse6", "gse7", "gse8", "gse9", "gse10"]
      }
    }
  },
  "translations": {
    "zh": {
      "instructions": "請選出每一句話符合自己平時情況的程度。",
      "gse1": "如果我盡力去做的話，我總是能夠解決難題的。",
      "gse2": "即使別人反對我，我仍有辦法取得我所要的。",
      "gse3": "對我來說，堅持理想和達成目標是輕而易舉的。",
      "gse4": "我自信能有效地應付任何突如其來的事情。",
      "gse5": "以我的才智，我定能應付意料之外的情況。",
      "gse6": "如果我付出必要的努力，我一定能解決大多數的難題。",
      "gse7": "我能冷靜地面對困難，因為我可信賴自己處理問題的能力。",
      "gse8": "面對一個難題時，我通常能找到幾個解決方法。",
      "gse9": "有麻煩的時候，我通常能想到一些應付的方法。",
      "gse10": "無論什麼事在我身上發生，我都能夠應付自如。",
      "gse_r1": "完全不正確",
      "gse_r2": "尚算正確",
      "gse_r3": "多數正確",
      "gse_r4": "完全正確"
    }
  },
  "x-psychoscale": {
    "scaleId": "gse",
    "versionId": "gse-openscales-zh",
    "locale": "zh",
    "edition": "OpenScales 授权版 · 繁體中文",
    "rights": "采用 OpenScales 发布的 CC BY 4.0 版本。保留原题、选项与计分，本站补充作答指引与解释。",
    "allowRedistribution": true,
    "sources": [
      { "label": "OpenScales 的授权记录与 OSD 原件", "url": "https://openscales.net/scale.php?code=GSE" },
      { "label": "开发者介绍的量表和计分", "url": "https://userpage.fu-berlin.de/health/engscal.htm" },
      { "label": "CC BY 4.0 使用条款", "url": "https://creativecommons.org/licenses/by/4.0/" }
    ],
    "outcome": {
      "dimension": "self_efficacy",
      "minimum": 10,
      "maximum": 40,
      "method": "十题相加，每题 1 到 4 分，总分 10 到 40 分。",
      "direction": "分数越高，表示你对自己应对不同挑战与解决问题的总体信心越强。",
      "interpretations": {},
      "defaultInterpretation": {
        "description": "这份自评反映你对自己处理困难的信心。面对不同问题、拥有不同资源时，你的感受可能会改变。",
        "nextStep": "如果想进一步了解这个结果，可以选一个正在面对的具体困难，想想哪些做法已有效，哪些地方还需要他人的支持。"
      }
    }
  }
}
`,r=`{
  "osd_version": "1.0",
  "definition": {
    "scale_info": {
      "name": "凯斯勒六项心理困扰量表（普通话）",
      "code": "K6",
      "description": "过去 30 天的非特异性心理困扰。提取作者普通话自评 K6+ 表单中用于 K6 计分的六项。",
      "citation": "Kessler RC, Barker PR, Colpe LJ, et al. Screening for serious mental illness in the general population. Arch Gen Psychiatry. 2003;60(2):184–189. Chinese translation: Yueqin Huang and Ping Liu, Peking University.",
      "license": "Copyright © Ronald C. Kessler, PhD. All rights reserved. Translations posted for unrestricted use with copyright notice and attribution.",
      "version": "1.0",
      "url": "https://rckessler.scholars.harvard.edu/k10-and-k6-scales"
    },
    "implementation": {
      "author": "PsychoScale",
      "notes": "保留普通话 K6+ 核心六项与原答选顺序，省去个人资料字段和 K6+ 附加问题。按作者计分 FAQ 使用 0–4 计分。"
    },
    "likert_options": {
      "points": 5,
      "min": 0,
      "max": 4,
      "labels": ["choice0", "choice1", "choice2", "choice3", "choice4"]
    },
    "dimensions": [{ "id": "distress", "name": "心理困扰" }],
    "items": [
      { "id": "instructions", "type": "inst", "text_key": "instructions" },
      { "id": "k6_1", "type": "likert", "text_key": "k6_1", "likert_reverse": true },
      { "id": "k6_2", "type": "likert", "text_key": "k6_2", "likert_reverse": true },
      { "id": "k6_3", "type": "likert", "text_key": "k6_3", "likert_reverse": true },
      { "id": "k6_4", "type": "likert", "text_key": "k6_4", "likert_reverse": true },
      { "id": "k6_5", "type": "likert", "text_key": "k6_5", "likert_reverse": true },
      { "id": "k6_6", "type": "likert", "text_key": "k6_6", "likert_reverse": true }
    ],
    "scoring": {
      "distress": {
        "method": "sum_coded",
        "items": ["k6_1", "k6_2", "k6_3", "k6_4", "k6_5", "k6_6"]
      }
    }
  },
  "translations": {
    "zh": {
      "instructions": "在过去 30 天中，您经常会感到……",
      "choice0": "无",
      "choice1": "偶尔",
      "choice2": "一部分时间",
      "choice3": "大部分时间",
      "choice4": "全部时间",
      "k6_1": "紧张？",
      "k6_2": "绝望？",
      "k6_3": "不安或烦躁？",
      "k6_4": "太沮丧以至于什么都不能让您愉快起来？",
      "k6_5": "做每一件事情都很费劲？",
      "k6_6": "无价值？"
    }
  },
  "x-psychoscale": {
    "scaleId": "k6",
    "versionId": "k6-zh-mandarin",
    "locale": "zh",
    "edition": "作者发布的普通话 K6+ 自评表单 · 六项计分题",
    "rights": "© Ronald C. Kessler, PhD. All rights reserved. 作者当前发布页允许在标注版权并引用原始论文后使用对应译本。普通话译者为黄悦勤、刘平（北京大学精神卫生研究所）。",
    "allowRedistribution": true,
    "sources": [
      { "label": "K6 普通话自评表单", "url": "https://rckessler.scholars.harvard.edu/sites/g/files/omnuum8166/files/2026-03/Chinese_Mandarin_K6.pdf" },
      { "label": "Kessler 团队计分说明", "url": "https://rckessler.scholars.harvard.edu/sites/g/files/omnuum8166/files/2026-03/Scoring_K6_K10.pdf" },
      { "label": "Kessler 等的原始研究（2003）", "url": "https://doi.org/10.1001/archpsyc.60.2.184" }
    ],
    "outcome": {
      "dimension": "distress",
      "maximum": 24,
      "method": "六题相加。每题按感受频度从「无」0 分到「全部时间」4 分，总分 0 到 24 分。",
      "direction": "分数越高，表示过去 30 天所报告的整体心理困扰越多。",
      "interpretations": {},
      "defaultInterpretation": {
        "description": "这个分数综合了几种不同心理困扰出现的频度。你可以结合近一个月的生活情况，回看哪些感受最常出现。",
        "nextStep": "如果这些感受持续、加重或影响睡眠和日常生活，可以把困扰和这次结果带给医生或心理健康专业人员讨论。"
      }
    }
  }
}
`,i=`{
  "osd_version": "1.0",
  "definition": {
    "scale_info": {
      "name": "两项抑郁症状筛查问卷（中国大陆简体中文）",
      "code": "PHQ2",
      "description": "过去两周两类抑郁症状的频度。按 PHQ 使用手册取中国大陆简体中文版 PHQ-9 的前两项。",
      "citation": "Kroenke K, Spitzer RL, Williams JBW. The Patient Health Questionnaire-2: validity of a two-item depression screener. Med Care. 2003;41(11):1284–1292. PHQ 系列由 Pfizer Inc. 教育基金支持开发。题项取自 OpenScales 收录的大陆简体版 PHQ-9：https://openscales.net/scale.php?code=PHQ9",
      "license": "No permission required to reproduce, translate, display, or distribute.",
      "version": "1.0",
      "url": "https://doi.org/10.1097/01.MLR.0000093487.78664.3C"
    },
    "implementation": {
      "author": "PsychoScale",
      "notes": "按手册取中文版 PHQ-9 的前两题，选项去除排版空格，统一简体字形与标点。"
    },
    "likert_options": {
      "points": 4,
      "min": 0,
      "max": 3,
      "labels": ["choice0", "choice1", "choice2", "choice3"]
    },
    "dimensions": [{ "id": "depression", "name": "抑郁症状" }],
    "items": [
      { "id": "instructions", "type": "inst", "text_key": "instructions" },
      { "id": "phq1", "type": "likert", "text_key": "phq1" },
      { "id": "phq2", "type": "likert", "text_key": "phq2" }
    ],
    "scoring": {
      "depression": {
        "method": "sum_coded",
        "items": ["phq1", "phq2"],
        "norms": {
          "thresholds": [
            { "min": 0, "max": 2, "label": "低于常用筛查参考线" },
            { "min": 3, "max": 6, "label": "达到进一步评估参考线" }
          ]
        }
      }
    }
  },
  "translations": {
    "zh": {
      "instructions": "在过去两周，您经常受到以下问题的困扰吗？",
      "choice0": "从来没有",
      "choice1": "有几天",
      "choice2": "刚超过一半天数",
      "choice3": "接近每天",
      "phq1": "做任何事都觉得沉闷或者根本不想做任何事",
      "phq2": "情绪低落、抑郁或绝望"
    }
  },
  "x-psychoscale": {
    "scaleId": "phq-2",
    "versionId": "phq-2-zh-cn",
    "locale": "zh",
    "edition": "PHQ-9 大陆简体译本 · 按手册取前两项",
    "rights": "PHQ 手册注明可复制、翻译、展示和分发。本站依据手册从大陆简体版 PHQ-9 取前两项。",
    "allowRedistribution": true,
    "sources": [
      { "label": "OpenScales 收录的简体中文题项出处", "url": "https://openscales.net/scale.php?code=PHQ9" },
      { "label": "PHQ 使用手册与计分说明", "url": "https://www.hss.gov.nt.ca/professionals/sites/professionals/files/resources/instruction-manual-phq-scoring.pdf#page=6" }
    ],
    "outcome": {
      "dimension": "depression",
      "maximum": 6,
      "method": "两题相加，每题 0 到 3 分，总分 0 到 6 分。",
      "direction": "分数越高，表示过去两周报告的情绪低落或兴趣减退出现得越频繁。3 分是使用手册给出的进一步评估参考线，适用分界会随人群与场景变化。",
      "interpretations": {
        "低于常用筛查参考线": {
          "description": "这次得分低于手册给出的常用进一步评估参考线。两道题只能反映过去两周的这两类感受。",
          "nextStep": "如果低落持续、反复出现，或已经影响生活，可以把你的感受和具体困难告诉医生或心理健康专业人员。"
        },
        "达到进一步评估参考线": {
          "description": "根据这次作答，情绪低落或兴趣减退在过去两周出现得较频繁，值得进一步了解。",
          "nextStep": "可以带着这次结果和医生或心理健康专业人员沟通，说明这些感受持续了多久、怎样影响日常生活。"
        }
      }
    }
  }
}
`,a=`{
  "osd_version": "1.0",
  "definition": {
    "scale_info": {
      "name": "世界卫生组织五项身心健康指标（中国大陆简体中文）",
      "code": "WHO5",
      "description": "过去两周的心理幸福感自评。简体中文题项来源于 WHO 发布的 Chinese PR 表单，保留原有计分和选项顺序。",
      "citation": "World Health Organization. The World Health Organization-Five Well-Being Index (WHO-5). Geneva: World Health Organization; 2024. License: CC BY-NC-SA 3.0 IGO. 简体中文译本由 Ernest Volinn 协调，题项来源：https://cdn.who.int/media/docs/default-source/mental-health/five-well-being-index-(who-5)/who5_chinese_pr.pdf",
      "license": "CC BY-NC-SA 3.0 IGO",
      "version": "1.0",
      "url": "https://www.who.int/publications/m/item/WHO-UCN-MSD-MHE-2024.01"
    },
    "implementation": {
      "author": "PsychoScale",
      "license": "CC BY-NC-SA 3.0 IGO",
      "license_url": "https://creativecommons.org/licenses/by-nc-sa/3.0/igo/",
      "notes": "数字化保留原题及响应选项。站点界面及结果说明由 PsychoScale 编写，使用本量表不代表 WHO 背书。"
    },
    "likert_options": {
      "points": 6,
      "min": 0,
      "max": 5,
      "labels": ["choice0", "choice1", "choice2", "choice3", "choice4", "choice5"]
    },
    "dimensions": [{ "id": "wellbeing", "name": "心理幸福感" }],
    "items": [
      { "id": "instructions", "type": "inst", "text_key": "instructions" },
      { "id": "who1", "type": "likert", "text_key": "who1", "likert_reverse": true },
      { "id": "who2", "type": "likert", "text_key": "who2", "likert_reverse": true },
      { "id": "who3", "type": "likert", "text_key": "who3", "likert_reverse": true },
      { "id": "who4", "type": "likert", "text_key": "who4", "likert_reverse": true },
      { "id": "who5", "type": "likert", "text_key": "who5", "likert_reverse": true }
    ],
    "scoring": {
      "wellbeing": {
        "method": "sum_coded",
        "items": ["who1", "who2", "who3", "who4", "who5"],
        "transform": [{ "op": "multiply", "value": 4 }],
        "norms": {
          "thresholds": [
            { "min": 0, "max": 48, "label": "近期幸福感偏低" },
            { "min": 52, "max": 100, "label": "达到量表参考分界" }
          ]
        }
      }
    }
  },
  "translations": {
    "zh": {
      "instructions": "请根据过去两星期的感受，为每句陈述选择最接近自己情况的选项。",
      "choice0": "从未有过",
      "choice1": "有时候",
      "choice2": "少于一半的时间",
      "choice3": "超过一半的时间",
      "choice4": "大部分时间",
      "choice5": "所有时间",
      "who1": "我感觉快乐、心情舒畅",
      "who2": "我感觉宁静和放松",
      "who3": "我感觉充满活力、精力充沛",
      "who4": "我睡醒时感到清新、得到了足够休息",
      "who5": "我每天生活充满了有趣的事情"
    }
  },
  "x-psychoscale": {
    "scaleId": "who-5",
    "versionId": "who-5-zh-cn",
    "locale": "zh",
    "edition": "中国大陆简体中文 · WHO 收录的 2007 译本",
    "rights": "按 CC BY-NC-SA 3.0 IGO 用于非商业用途。题项来自 WHO 收录的既有译本，PsychoScale 编写了线上简短作答指引和结果说明。",
    "allowRedistribution": true,
    "sources": [
      { "label": "中国大陆简体中文版（WHO 收录）", "url": "https://cdn.who.int/media/docs/default-source/mental-health/five-well-being-index-(who-5)/who5_chinese_pr.pdf" },
      { "label": "WHO 计分说明（2024）", "url": "https://cdn.who.int/media/docs/default-source/mental-health/who-5_english-original4da539d6ed4b49389e3afe47cda2326a.pdf#page=7" },
      { "label": "CC BY-NC-SA 3.0 IGO 使用条款", "url": "https://creativecommons.org/licenses/by-nc-sa/3.0/igo/" }
    ],
    "outcome": {
      "dimension": "wellbeing",
      "maximum": 100,
      "rawMaximum": 25,
      "method": "五题分数相加得到原始分，再乘以 4 换算成 0 到 100 分。",
      "direction": "分数越高，表示过去两周感受到的心理幸福感越好。WHO 将低于 50 分作为可考虑进一步评估的参考。",
      "interpretations": {
        "近期幸福感偏低": {
          "description": "过去两周里，愉快、有活力或休息充分的感受可能出现得较少。",
          "nextStep": "如果这种状态持续或已经影响日常生活，可以带着结果和医生或心理健康专业人员聊聊。"
        },
        "达到量表参考分界": {
          "description": "你的分数处在 WHO 建议分界值的上方，反映的是过去两周的感受。",
          "nextStep": "如果仍有让你困扰的感受，可以记录它们何时出现，也可以和信任的人或专业人员聊聊。"
        }
      }
    }
  }
}
`,o=new Set([`equals`,`not_equals`,`greater_than`,`less_than`,`in`,`not_in`,`is_answered`,`is_not_answered`]);function s(e,t,n){if(`all`in e||`any`in e){let r=`all`in e?e.all:e.any;if(!r.length)throw Error(`条件组不能为空`);for(let e of r)s(e,t,n)}else if(!(e.item?!e.parameter&&t.has(e.item):e.parameter&&Object.hasOwn(n,e.parameter))||!o.has(e.operator))throw Error(`无法执行跳题条件`)}function c(e,t){return t.response_scale?e.response_scales?.[t.response_scale]:e.likert_options??e.response_scales?.default}function l(e){let t=JSON.parse(e),{definition:n,translations:r,"x-psychoscale":i}=t;if(t.osd_version!==`1.0`||!i?.versionId||!r?.[i.locale]||!n?.items)throw Error(`缺少受支持的 OSD 版本、译本或施测定义`);if([`variants`,`computed_variables`,`shuffle_questions`,`shuffle_sections`,`consent`].some(e=>Object.hasOwn(n,e)))throw Error(`此施测定义包含当前版本尚未支持的流程规则`);let a=r[i.locale],o=new Set;for(let e of n.items){if(!e.id||o.has(e.id))throw Error(`题目 ID 重复或缺失`);if(![`likert`,`multi`,`number`,`short`,`long`,`inst`,`section`].includes(e.type))throw Error(`尚未支持题型 `+e.type);if([`variant_when`,`validation`,`randomize`,`randomize_options`,`option_set`,`likert_labels`,`likert_points`].some(t=>Object.hasOwn(e,t))||e.revisable===!1)throw Error(`此题包含当前版本尚未支持的规则：`+e.id);e.visible_when&&s(e.visible_when,o,n.parameters??{});for(let t of[e.text_key,e.title_key,e.question_head])if(t&&!a[t])throw Error(`缺少译文：`+t);if(e.type!==`section`&&!e.text_key)throw Error(`缺少题目文本：`+e.id);if(e.type===`likert`){let t=c(n,e);if(!t||!Number.isInteger(t.points)||t.points<2||t.max-t.min+1!==t.points||t.labels.length!==t.points||t.labels.some(e=>!a[e])||t.question_head&&!a[t.question_head])throw Error(`选项或译文不完整：`+e.id)}if(e.type===`multi`&&(!e.options?.length||e.options.some(e=>!a[e.text_key])))throw Error(`选项或译文不完整：`+e.id);o.add(e.id)}let l=new Map(n.items.map(e=>[e.id,e]));if(!n.scoring[i.outcome.dimension])throw Error(`结果页引用的计分维度不存在`);for(let e of Object.values(n.scoring)){if(![`sum_coded`,`mean_coded`].includes(e.method)||!e.items||[`scores`,`value_map`,`item_coding`,`variants`].some(t=>Object.hasOwn(e,t)))throw Error(`此量表包含当前版本尚未支持的计分方法`);if(e.transform?.some(e=>![`multiply`,`add`,`subtract`,`divide`].includes(e.op)||!Number.isFinite(e.value)||e.op===`divide`&&e.value===0))throw Error(`无法执行分数转换`);let t=Array.isArray(e.items)?e.items.map(e=>[e,1]):Object.entries(e.items);for(let[e,n]of t){let t=l.get(e);if(!t||![`likert`,`multi`,`number`].includes(t.type)||![-1,0,1].includes(n)||n===-1&&t.type!==`likert`)throw Error(`无法计分的题目：`+e)}}return t}function u(e,t){return t?e.translations[e[`x-psychoscale`].locale][t]??``:``}function d(e,t){if(t.type===`multi`)return t.options.map(t=>({label:u(e,t.text_key),value:t.value}));if(t.type!==`likert`)return[];let n=c(e.definition,t),r=n.labels.map((t,r)=>({label:u(e,t),value:n.min+r}));return(t.likert_reverse??n.order===`descending`)&&r.reverse(),r}function f(e,t,n){if(!e)return!0;if(`all`in e)return e.all.every(e=>f(e,t,n));if(`any`in e)return e.any.some(e=>f(e,t,n));let r=e.item?t[e.item]:n[e.parameter];if(e.operator===`is_answered`)return r!==void 0;if(e.operator===`is_not_answered`)return r===void 0;if(r===void 0)return!1;switch(e.operator){case`equals`:return r===e.value;case`not_equals`:return r!==e.value;case`greater_than`:return typeof r==`number`&&typeof e.value==`number`&&r>e.value;case`less_than`:return typeof r==`number`&&typeof e.value==`number`&&r<e.value;case`in`:return Array.isArray(e.value)&&e.value.includes(r);case`not_in`:return Array.isArray(e.value)&&!e.value.includes(r)}}function p(e,t){let n=[],r={},i=Object.fromEntries(Object.entries(e.definition.parameters??{}).map(([e,t])=>[e,t.default])),a=!0;for(let o of e.definition.items){if(o.type===`section`&&(a=f(o.visible_when,r,i)),!a||!f(o.visible_when,r,i))continue;n.push(o);let s=t[o.id];(d(e,o).some(e=>e.value===s)||o.type===`number`&&typeof s==`number`&&Number.isFinite(s)&&s>=(o.min??-1/0)&&s<=(o.max??1/0)||[`short`,`long`].includes(o.type)&&typeof s==`string`&&s.trim().length>0)&&(r[o.id]=s)}let o=n.filter(e=>e.type!==`section`&&e.type!==`inst`);return{visible:n,questions:o,activeAnswers:r,missing:o.filter(e=>r[e.id]===void 0)}}function m(e,t){let{missing:n,activeAnswers:r}=p(e,t);if(n.length)return null;let i=e[`x-psychoscale`].outcome,a=e.definition.scoring[i.dimension],o=Array.isArray(a.items)?a.items.map(e=>[e,1]):Object.entries(a.items),s=[];for(let[t,n]of o){if(n===0||!Object.hasOwn(r,t))continue;let i=r[t];if(typeof i!=`number`)return null;if(n===-1){let n=c(e.definition,e.definition.items.find(e=>e.id===t));s.push(n.min+n.max-i)}else s.push(i)}if(!s.length)return null;let l=s.reduce((e,t)=>e+t,0),u=a.method===`mean_coded`?l/s.length:l,d=(a.transform??[]).reduce((e,t)=>t.op===`multiply`?e*t.value:t.op===`divide`?e/t.value:t.op===`subtract`?e-t.value:e+t.value,u),f=a.norms?.thresholds.find(e=>d>=e.min&&d<=e.max),m=(f?i.interpretations[f.label]:void 0)??i.defaultInterpretation;return{raw:u,value:d,band:f?.label,interpretation:m}}function h(e){let{"x-psychoscale":t,...n}=e;return JSON.stringify(n,null,2)+`
`}var g=new Map(Object.values(Object.assign({"../../../../data/scales/GAD7.osd":t,"../../../../data/scales/GSE.osd":n,"../../../../data/scales/K6.osd":r,"../../../../data/scales/PHQ2.osd":i,"../../../../data/scales/WHO5.osd":a})).map(e=>{let t=l(e);return[t[`x-psychoscale`].scaleId,t]}));for(let t of e){if(t.status!==`available`)continue;let e=g.get(t.id);if(!e||e[`x-psychoscale`].versionId!==t.versionId||e.definition.items.filter(e=>![`inst`,`section`].includes(e.type)).length!==t.itemCount)throw Error(`量表目录与施测文件不一致：`+t.id)}function _(e){return g.get(e)}export{m as a,p as i,h as n,u as o,d as r,_ as t};