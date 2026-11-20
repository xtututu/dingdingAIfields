import { FieldType, fieldDecoratorKit, FormItemComponent, FieldExecuteCode, AuthorizationType } from 'dingtalk-docs-cool-app';


const { t } = fieldDecoratorKit;

// 通过addDomainList添加请求接口的域名
fieldDecoratorKit.setDomainList(['api.exchangerate-api.com','token.yishangcloud.cn','open.feishu.cn','pay.xunkecloud.cn']);

fieldDecoratorKit.setDecorator({
  name: '亚马逊卖家资料详情采集',
  // 定义AI 字段的i18n语言资源
  i18nMap: {
    'zh-CN': {
        "sellerUrl": "输入的卖家主页链接",
        "seller_id": "卖家ID",
        "seller_name": "卖家名称",
        "marketplace": "亚马逊站点",
        "business_name": "企业名称",
        "business_address": "企业地址",
        "country": "卖家所在国家或地区代码",
        "seller_phone_number": "卖家联系电话",
        "description": "卖家简介",
        "url": "卖家资料链接",
        "products_link": "卖家商品列表链接",
        "products_count": "上游返回商品数量",
        "stars": "卖家评分",
        "rating_positive": "好评率",
        "rating_count": "评价数量",
        "rating_count_lifetime": "累计评价数量",
        "rating_count_m1": "近1个月评价数量",
        "rating_count_m3": "近3个月评价数量",
        "rating_count_m12": "近12个月评价数量",
        "star_1": "一星评价占比",
        "star_2": "二星评价占比",
        "star_3": "三星评价占比",
        "star_4": "四星评价占比",
        "star_5": "五星评价占比",
        "feedbacks": "买家评价",
        "delivery_rates": "配送费用说明",
        "shipping_policies": "配送政策",
        "return_policy": "退货政策",
        "fetched_at": "抓取时间"
      },
      'en-US': {
        "sellerUrl": "Input seller homepage link",
        "seller_id": "Seller ID",
        "seller_name": "Seller Name",
        "marketplace": "Amazon Marketplace",
        "business_name": "Business Name",
        "business_address": "Business Address",
        "country": "Seller Country or Region Code",
        "seller_phone_number": "Seller Contact Phone",
        "description": "Seller Description",
        "url": "Seller Profile Link",
        "products_link": "Seller Product List Link",
        "products_count": "Returned Product Count",
        "stars": "Seller Star Rating",
        "rating_positive": "Positive Rating Rate",
        "rating_count": "Rating Count",
        "rating_count_lifetime": "Lifetime Rating Count",
        "rating_count_m1": "Rating Count (Last 1 Month)",
        "rating_count_m3": "Rating Count (Last 3 Months)",
        "rating_count_m12": "Rating Count (Last 12 Months)",
        "star_1": "1-Star Rating Ratio",
        "star_2": "2-Star Rating Ratio",
        "star_3": "3-Star Rating Ratio",
        "star_4": "4-Star Rating Ratio",
        "star_5": "5-Star Rating Ratio",
        "feedbacks": "Buyer Feedbacks",
        "delivery_rates": "Delivery Fee Information",
        "shipping_policies": "Shipping Policies",
        "return_policy": "Return Policy",
        "fetched_at": "Fetch time"
      },
      'ja-JP': {
        "sellerUrl": "入力するセラーホームページリンク",
        "seller_id": "セラーID",
        "seller_name": "セラー名",
        "marketplace": "Amazonマーケットプレイス",
        "business_name": "法人名",
        "business_address": "法人住所",
        "country": "セラーの国または地域コード",
        "seller_phone_number": "セラー連絡先電話番号",
        "description": "セラー紹介文",
        "url": "セラープロフィールリンク",
        "products_link": "セラー商品一覧リンク",
        "products_count": "取得商品数",
        "stars": "セラー評価",
        "rating_positive": "高評価率",
        "rating_count": "評価件数",
        "rating_count_lifetime": "累計評価件数",
        "rating_count_m1": "直近1ヶ月評価件数",
        "rating_count_m3": "直近3ヶ月評価件数",
        "rating_count_m12": "直近12ヶ月評価件数",
        "star_1": "1つ星評価割合",
        "star_2": "2つ星評価割合",
        "star_3": "3つ星評価割合",
        "star_4": "4つ星評価割合",
        "star_5": "5つ星評価割合",
        "feedbacks": "購入者フィードバック",
        "delivery_rates": "配送料案内",
        "shipping_policies": "配送ポリシー",
        "return_policy": "返品ポリシー",
        "fetched_at": "取得時間"
      },
  },
    errorMessages: {
    // 定义错误信息集合
    'error2': t('errorTips2'),
    'error1': t('errorTips1'),
    'error3': t('errorTips3'),
    'error4': t('errorTips4'),
  },
  authorizations: 
    {
      id: 'auth_id',// 授权的id，用于context.fetch第三个参数指定使用
      platform: 'yishangcloud',// 授权平台，目前可以填写当前平台名称
      type: AuthorizationType.HeaderBearerToken, // 授权类型
      required: true,// 设置为选填，用户如果填了授权信息，请求中则会携带授权信息，否则不带授权信息
      instructionsUrl: "https://token.yishangcloud.cn/",// 帮助链接，告诉使用者如何填写这个apikey
      label: '关联账号', // 授权平台，告知用户填写哪个平台的信息
      tooltips: '请配置授权', // 提示，引导用户添加授权
      icon: { // 当前平台的图标
        light: 'https://token.yishangcloud.cn/logo1.png', 
        dark: 'https://token.yishangcloud.cn/logo1.png'
      }
    },
  // 定义AI 字段的入参
  formItems: [
    {
      key: 'sellerUrl',
      label: t('sellerUrl'),
      component: FormItemComponent.FieldSelect,
      tooltips: {
        title:  '请传入亚马逊卖家主页链接'  
      },
      props: {
        mode: 'single',
        supportTypes: [FieldType.Text],
      },
      validator: {
        required: true,
      }
    }
    
  ],
  // 定义AI 字段的返回结果类型
  resultType: {
    type: FieldType.Object,
     extra: {
      icon: {
        light: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/brz_ljhswalryht/ljhwZthlaukjlkulzlp/2026Q4/marketplace_sku_approve/7709781403617037587_image_1%20(5).png',
      },
      properties: [
        { key: 'seller_id', type: FieldType.Text, title: t('seller_id'), primary: true },
        { key: 'seller_name', type: FieldType.Text, title: t('seller_name') },
        { key: 'marketplace', type: FieldType.Text, title: t('marketplace') },
        { key: 'business_name', type: FieldType.Text, title: t('business_name') },
        { key: 'business_address', type: FieldType.Text, title: t('business_address') },
        { key: 'country', type: FieldType.Text, title: t('country') },
        { key: 'seller_phone_number', type: FieldType.Text, title: t('seller_phone_number') },
        { key: 'description', type: FieldType.Text, title: t('description') },
        { key: 'url', type: FieldType.Text, title: t('url') },
        { key: 'products_link', type: FieldType.Text, title: t('products_link') },
        {
          key: 'products_count',
          type: FieldType.Number,
          title: t('products_count'),
        },
        { key: 'stars', type: FieldType.Text, title: t('stars') },
        { key: 'rating_positive', type: FieldType.Text, title: t('rating_positive') },
        {
          key: 'rating_count',
          type: FieldType.Number,
          title: t('rating_count'),
        },
        {
          key: 'rating_count_lifetime',
          type: FieldType.Number,
          title: t('rating_count_lifetime'),
        },
        {
          key: 'rating_count_m1',
          type: FieldType.Number,
          title: t('rating_count_m1'),
        },
        {
          key: 'rating_count_m3',
          type: FieldType.Number,
          title: t('rating_count_m3'),
        },
        {
          key: 'rating_count_m12',
          type: FieldType.Number,
          title: t('rating_count_m12'),
        },
        { key: 'star_1', type: FieldType.Text, title: t('star_1') },
        { key: 'star_2', type: FieldType.Text, title: t('star_2') },
        { key: 'star_3', type: FieldType.Text, title: t('star_3') },
        { key: 'star_4', type: FieldType.Text, title: t('star_4') },
        { key: 'star_5', type: FieldType.Text, title: t('star_5') },
        { key: 'feedbacks', type: FieldType.Text, title: t('feedbacks') },
        { key: 'delivery_rates', type: FieldType.Text, title: t('delivery_rates') },
        { key: 'shipping_policies', type: FieldType.Text, title: t('shipping_policies') },
        { key: 'return_policy', type: FieldType.Text, title: t('return_policy') },
        {
          key: 'fetched_at',
          type: FieldType.Text,
          title: t('fetched_at'),
        },
    ]
  }
    
  },
  // formItemParams 为运行时传入的字段参数，对应字段配置里的 formItems （如引用的依赖字段）
execute: async (context: any, formItemParams: any) => {
  const { sellerUrl } = formItemParams;
  

  // 日志工具
  const debugLog = (arg: any) => {
    console.log(JSON.stringify({
      timestamp: new Date().toISOString(),
      ...arg
    }));
  };


  try {

    let toolId: string;
    let toolArgs: Record<string, string>;

    toolId = 'action-brightdata-amazon-seller';
    toolArgs = { url: sellerUrl };

      
      const requestBody = {
        name: 'execute_tools',
        arguments: { toolId, arguments: toolArgs }
      };

    console.log('===请求参数===', JSON.stringify(requestBody, null, 2));

    const resp = await context.fetch(
      'https://token.yishangcloud.cn/api/super-link/tool-calls',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      },
      'auth_id'
    );
    

    const data: any = await resp.json();
    console.log(data);
    if (!resp.ok) {
      if (data.success === false) {
        throw new Error(data.message || data)
      } else {
        throw new Error(data.error.message || data.message)
      }
    }


    const seller = (data.data.result?.value ?? []).find(
        (item: any) => !item.error && !item.error_code && item.seller_id
      );

      if (!seller) {
        return null;
      }

      const domain = (seller.url || seller.input?.url || '')
        .replace(/^https?:\/\//i, '')
        .split('/')[0]
        .toLowerCase()
        .replace(/^www\./, '');

      const marketplaceMap = {
        'amazon.com': '美国站',
        'amazon.ca': '加拿大站',
        'amazon.com.mx': '墨西哥站',
        'amazon.com.br': '巴西站',
        'amazon.co.uk': '英国站',
        'amazon.de': '德国站',
        'amazon.fr': '法国站',
        'amazon.it': '意大利站',
        'amazon.es': '西班牙站',
        'amazon.nl': '荷兰站',
        'amazon.se': '瑞典站',
        'amazon.pl': '波兰站',
        'amazon.com.be': '比利时站',
        'amazon.ie': '爱尔兰站',
        'amazon.co.jp': '日本站',
        'amazon.in': '印度站',
        'amazon.com.au': '澳大利亚站',
        'amazon.sg': '新加坡站',
        'amazon.ae': '阿联酋站',
        'amazon.sa': '沙特站',
        'amazon.eg': '埃及站',
        'amazon.com.tr': '土耳其站',
        'amazon.co.za': '南非站'
      };


    return {
      code: FieldExecuteCode.Success,
      data: {
          id: `${Math.random()}`,
          seller_id: seller.seller_id ?? '',
          seller_name: seller.seller_name ?? '',
          marketplace: marketplaceMap[domain] ?? domain,
          business_name: seller.buisness_name ?? '',
          business_address: seller.buisness_address ?? '',
          country: seller.country ?? '',
          seller_phone_number: seller.seller_phone_number ?? '',
          description: seller.description ?? '',
          url: seller.url ?? seller.input?.url ?? '',
          products_link: seller.products_link ?? '',
          products_count: seller.products_count ?? null,
          stars: seller.stars ?? '',
          rating_positive: seller.rating_positive ?? '',
          rating_count: seller.rating_count ?? null,
          rating_count_lifetime: seller.rating_count_lifetime ?? null,
          rating_count_m1: seller.rating_count_m1 ?? null,
          rating_count_m3: seller.rating_count_m3 ?? null,
          rating_count_m12: seller.rating_count_m12 ?? null,
          star_1: seller.feedbacks_percentages?.star_1 ?? '',
          star_2: seller.feedbacks_percentages?.star_2 ?? '',
          star_3: seller.feedbacks_percentages?.star_3 ?? '',
          star_4: seller.feedbacks_percentages?.star_4 ?? '',
          star_5: seller.feedbacks_percentages?.star_5 ?? '',
          feedbacks: (seller.feedbacks ?? [])
            .map((feedback: any) => [
              feedback.date,
              feedback.stars,
              feedback.text,
            ].filter(Boolean).join('；'))
            .join('\n'),
          delivery_rates: seller.delivery_rates ?? '',
          shipping_policies: seller.shipping_policies ?? '',
          return_policy: Array.isArray(seller.return_policy)
            ? seller.return_policy.join('\n')
            : seller.return_policy ?? '',
          fetched_at: new Date().toLocaleString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).replace(/\//g,'/').replace(/\s+/,' ').replace(/:/,':'),
      },
    };
  } catch (err: any) {
    let errMsg = String(err?.message || err);
    errMsg = errMsg.replace(/\s*[Rr]equest id: .*$/, '');
    console.log(errMsg);

    if (errMsg.includes('令牌额度已用尽') || errMsg.includes('quota') || errMsg.includes('额度')) {
      return { code: FieldExecuteCode.QuotaExhausted };
    }
    if (errMsg.includes('gemini image generation failed') || errMsg.includes('当前分组上游负载已饱和') || errMsg.includes('request') || errMsg.includes("google gemini timeout") || errMsg.includes('官方超时')) {
      return { code: FieldExecuteCode.Error, errorMessage: 'error3' };
    }
    if (errMsg.includes('无效的令牌')) {
      return { code: FieldExecuteCode.AuthorizationError };
    }

    return {
      code: FieldExecuteCode.Error,
      extra: { errorMessage: errMsg }
    };
  }
}
});
export default fieldDecoratorKit;
