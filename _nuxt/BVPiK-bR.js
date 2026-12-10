//# allFunctionsCalledOnLoad
import{t as e}from"./C1opzPxf.js";var t=`{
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
`,r=new Set([`equals`,`not_equals`,`greater_than`,`less_than`,`in`,`not_in`,`is_answered`,`is_not_answered`]);function i(e,t,n){if(`all`in e||`any`in e){let r=`all`in e?e.all:e.any;if(!r.length)throw Error(`条件组不能为空`);for(let e of r)i(e,t,n)}else if(!(e.item?!e.parameter&&t.has(e.item):e.parameter&&Object.hasOwn(n,e.parameter))||!r.has(e.operator))throw Error(`无法执行跳题条件`)}function a(e,t){return t.response_scale?e.response_scales?.[t.response_scale]:e.likert_options??e.response_scales?.default}function o(e){let t=JSON.parse(e),{definition:n,translations:r,"x-psychoscale":o}=t;if(t.osd_version!==`1.0`||!o?.versionId||!r?.[o.locale]||!n?.items)throw Error(`缺少受支持的 OSD 版本、译本或施测定义`);if([`variants`,`computed_variables`,`shuffle_questions`,`shuffle_sections`,`consent`].some(e=>Object.hasOwn(n,e)))throw Error(`此施测定义包含当前版本尚未支持的流程规则`);let s=r[o.locale],c=new Set;for(let e of n.items){if(!e.id||c.has(e.id))throw Error(`题目 ID 重复或缺失`);if(![`likert`,`multi`,`number`,`short`,`long`,`inst`,`section`].includes(e.type))throw Error(`尚未支持题型 `+e.type);if([`variant_when`,`validation`,`randomize`,`randomize_options`,`option_set`,`likert_labels`,`likert_points`].some(t=>Object.hasOwn(e,t))||e.revisable===!1)throw Error(`此题包含当前版本尚未支持的规则：`+e.id);e.visible_when&&i(e.visible_when,c,n.parameters??{});for(let t of[e.text_key,e.title_key,e.question_head])if(t&&!s[t])throw Error(`缺少译文：`+t);if(e.type!==`section`&&!e.text_key)throw Error(`缺少题目文本：`+e.id);if(e.type===`likert`){let t=a(n,e);if(!t||!Number.isInteger(t.points)||t.points<2||t.max-t.min+1!==t.points||t.labels.length!==t.points||t.labels.some(e=>!s[e])||t.question_head&&!s[t.question_head])throw Error(`选项或译文不完整：`+e.id)}if(e.type===`multi`&&(!e.options?.length||e.options.some(e=>!s[e.text_key])))throw Error(`选项或译文不完整：`+e.id);c.add(e.id)}let l=new Map(n.items.map(e=>[e.id,e]));if(!n.scoring[o.outcome.dimension])throw Error(`结果页引用的计分维度不存在`);for(let e of Object.values(n.scoring)){if(![`sum_coded`,`mean_coded`].includes(e.method)||!e.items||[`scores`,`value_map`,`item_coding`,`variants`].some(t=>Object.hasOwn(e,t)))throw Error(`此量表包含当前版本尚未支持的计分方法`);if(e.transform?.some(e=>![`multiply`,`add`,`subtract`,`divide`].includes(e.op)||!Number.isFinite(e.value)||e.op===`divide`&&e.value===0))throw Error(`无法执行分数转换`);let t=Array.isArray(e.items)?e.items.map(e=>[e,1]):Object.entries(e.items);for(let[e,n]of t){let t=l.get(e);if(!t||![`likert`,`multi`,`number`].includes(t.type)||![-1,0,1].includes(n)||n===-1&&t.type!==`likert`)throw Error(`无法计分的题目：`+e)}}return t}function s(e,t){return t?e.translations[e[`x-psychoscale`].locale][t]??``:``}function c(e,t){if(t.type===`multi`)return t.options.map(t=>({label:s(e,t.text_key),value:t.value}));if(t.type!==`likert`)return[];let n=a(e.definition,t),r=n.labels.map((t,r)=>({label:s(e,t),value:n.min+r}));return(t.likert_reverse??n.order===`descending`)&&r.reverse(),r}function l(e,t,n){if(!e)return!0;if(`all`in e)return e.all.every(e=>l(e,t,n));if(`any`in e)return e.any.some(e=>l(e,t,n));let r=e.item?t[e.item]:n[e.parameter];if(e.operator===`is_answered`)return r!==void 0;if(e.operator===`is_not_answered`)return r===void 0;if(r===void 0)return!1;switch(e.operator){case`equals`:return r===e.value;case`not_equals`:return r!==e.value;case`greater_than`:return typeof r==`number`&&typeof e.value==`number`&&r>e.value;case`less_than`:return typeof r==`number`&&typeof e.value==`number`&&r<e.value;case`in`:return Array.isArray(e.value)&&e.value.includes(r);case`not_in`:return Array.isArray(e.value)&&!e.value.includes(r)}}function u(e,t){let n=[],r={},i=Object.fromEntries(Object.entries(e.definition.parameters??{}).map(([e,t])=>[e,t.default])),a=!0;for(let o of e.definition.items){if(o.type===`section`&&(a=l(o.visible_when,r,i)),!a||!l(o.visible_when,r,i))continue;n.push(o);let s=t[o.id];(c(e,o).some(e=>e.value===s)||o.type===`number`&&typeof s==`number`&&Number.isFinite(s)&&s>=(o.min??-1/0)&&s<=(o.max??1/0)||[`short`,`long`].includes(o.type)&&typeof s==`string`&&s.trim().length>0)&&(r[o.id]=s)}let o=n.filter(e=>e.type!==`section`&&e.type!==`inst`);return{visible:n,questions:o,activeAnswers:r,missing:o.filter(e=>r[e.id]===void 0)}}function d(e,t){let{missing:n,activeAnswers:r}=u(e,t);if(n.length)return null;let i=e[`x-psychoscale`].outcome,o=e.definition.scoring[i.dimension],s=Array.isArray(o.items)?o.items.map(e=>[e,1]):Object.entries(o.items),c=[];for(let[t,n]of s){if(n===0||!Object.hasOwn(r,t))continue;let i=r[t];if(typeof i!=`number`)return null;if(n===-1){let n=a(e.definition,e.definition.items.find(e=>e.id===t));c.push(n.min+n.max-i)}else c.push(i)}if(!c.length)return null;let l=c.reduce((e,t)=>e+t,0),d=o.method===`mean_coded`?l/c.length:l,f=(o.transform??[]).reduce((e,t)=>t.op===`multiply`?e*t.value:t.op===`divide`?e/t.value:t.op===`subtract`?e-t.value:e+t.value,d),p=o.norms?.thresholds.find(e=>f>=e.min&&f<=e.max),m=p?i.interpretations[p.label]:void 0;return{raw:d,value:f,band:p?.label,interpretation:m}}function f(e){let{"x-psychoscale":t,...n}=e;return JSON.stringify(n,null,2)+`
`}var p=new Map(Object.values(Object.assign({"../../../../data/scales/GAD7.osd":t,"../../../../data/scales/WHO5.osd":n})).map(e=>{let t=o(e);return[t[`x-psychoscale`].scaleId,t]}));for(let t of e){if(t.status!==`available`)continue;let e=p.get(t.id);if(!e||e[`x-psychoscale`].versionId!==t.versionId||e.definition.items.filter(e=>![`inst`,`section`].includes(e.type)).length!==t.itemCount)throw Error(`量表目录与施测文件不一致：`+t.id)}function m(e){return p.get(e)}export{d as a,u as i,f as n,s as o,c as r,m as t};