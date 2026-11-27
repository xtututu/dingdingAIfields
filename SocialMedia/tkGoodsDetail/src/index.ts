import { FieldType, fieldDecoratorKit, FormItemComponent, FieldExecuteCode, AuthorizationType } from 'dingtalk-docs-cool-app';


const { t } = fieldDecoratorKit;

// 通过addDomainList添加请求接口的域名
fieldDecoratorKit.setDomainList(['api.exchangerate-api.com','token.yishangcloud.cn','open.feishu.cn','pay.xunkecloud.cn']);

fieldDecoratorKit.setDecorator({
  name: 'TikTok Shop 商品详情提取',
  // 定义AI 字段的i18n语言资源
  i18nMap: {
    'zh-CN':{
        "videoUrl": "输入的视频链接",
        "product_id": "商品ID",
        "title": "商品标题",
        "region": "商品地区",
        "currency": "价格币种",
        "min_price": "最低SKU售价",
        "max_price": "最高SKU售价",
        "min_original_price": "最低SKU原价",
        "sold_count": "商品累计销量（全球口径）",
        "rating": "商品评分",
        "review_count": "商品评价数",
        "brand": "商品品牌",
        "category": "商品分类",
        "description": "商品详情文字",
        "product_images": "商品图片链接",
        "detail_images": "详情图片链接",
        "variant_groups": "商品规格",
        "specifications": "商品属性",
        "sku_details": "SKU明细",
        "seller_id": "店铺ID",
        "shop_name": "店铺名称",
        "shop_url": "店铺链接",
        "shop_rating": "店铺评分",
        "shop_followers": "店铺粉丝数",
        "shipping_fee": "运费",
        "delivery_info": "配送说明",
        "product_url": "商品链接",
        "fetched_at": "抓取完成时间"
      },
      'en-US': {
    "videoUrl": "Input video link",
    "product_id": "Product ID",
    "title": "Product title",
    "region": "Product region",
    "currency": "Price currency",
    "min_price": "Minimum SKU selling price",
    "max_price": "Maximum SKU selling price",
    "min_original_price": "Minimum SKU original price",
    "sold_count": "Total product sales (global)",
    "rating": "Product rating",
    "review_count": "Review count",
    "brand": "Product brand",
    "category": "Product category",
    "description": "Product description text",
    "product_images": "Product image links",
    "detail_images": "Detail image links",
    "variant_groups": "Product variants",
    "specifications": "Product specifications",
    "sku_details": "SKU details",
    "seller_id": "Shop ID",
    "shop_name": "Shop name",
    "shop_url": "Shop link",
    "shop_rating": "Shop rating",
    "shop_followers": "Shop followers",
    "shipping_fee": "Shipping fee",
    "delivery_info": "Delivery information",
    "product_url": "Product link",
    "fetched_at": "Fetch completion time"
}
,
      'ja-JP': {
    "videoUrl": "入力動画リンク",
    "product_id": "商品ID",
    "title": "商品タイトル",
    "region": "商品地域",
    "currency": "価格通貨",
    "min_price": "最低SKU販売価格",
    "max_price": "最高SKU販売価格",
    "min_original_price": "最低SKU定価",
    "sold_count": "商品累計販売数（グローバル基準）",
    "rating": "商品評価",
    "review_count": "商品レビュー数",
    "brand": "商品ブランド",
    "category": "商品カテゴリ",
    "description": "商品詳細テキスト",
    "product_images": "商品画像リンク",
    "detail_images": "詳細画像リンク",
    "variant_groups": "商品バリエーション",
    "specifications": "商品属性",
    "sku_details": "SKU明細",
    "seller_id": "ショップID",
    "shop_name": "ショップ名",
    "shop_url": "ショップリンク",
    "shop_rating": "ショップ評価",
    "shop_followers": "ショップフォロワー数",
    "shipping_fee": "送料",
    "delivery_info": "配送案内",
    "product_url": "商品リンク",
    "fetched_at": "取得完了時間"
}
,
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
      key: 'videoUrl',
      label: t('videoUrl'),
      component: FormItemComponent.FieldSelect,
      tooltips: {
        title:  '请传入视频链接'  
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
        { key: 'product_id', type: FieldType.Text, title: t('product_id'), primary: true },
        { key: 'title', type: FieldType.Text, title: t('title') },
        { key: 'region', type: FieldType.Text, title: t('region') },
        { key: 'currency', type: FieldType.Text, title: t('currency') },
        { key: 'min_price', type: FieldType.Number, title: t('min_price') },
        { key: 'max_price', type: FieldType.Number, title: t('max_price') },
        { key: 'min_original_price', type: FieldType.Number, title: t('min_original_price') },
        {
          key: 'sold_count',
          type: FieldType.Number,
          title: t('sold_count')
        },
        { key: 'rating', type: FieldType.Number, title: t('rating') },
        {
          key: 'review_count',
          type: FieldType.Number,
          title: t('review_count')
        },
        { key: 'brand', type: FieldType.Text, title: t('brand') },
        { key: 'category', type: FieldType.Text, title: t('category') },
        { key: 'description', type: FieldType.Text, title: t('description') },
        { key: 'product_images', type: FieldType.Text, title: t('product_images') },
        { key: 'detail_images', type: FieldType.Text, title: t('detail_images') },
        { key: 'variant_groups', type: FieldType.Text, title: t('variant_groups') },
        { key: 'specifications', type: FieldType.Text, title: t('specifications') },
        { key: 'sku_details', type: FieldType.Text, title: t('sku_details') },
        { key: 'seller_id', type: FieldType.Text, title: t('seller_id') },
        { key: 'shop_name', type: FieldType.Text, title: t('shop_name') },
        { key: 'shop_url', type: FieldType.Text, title: t('shop_url') },
        { key: 'shop_rating', type: FieldType.Number, title: t('shop_rating') },
        {
          key: 'shop_followers',
          type: FieldType.Number,
          title: t('shop_followers')
        },
        { key: 'shipping_fee', type: FieldType.Number, title: t('shipping_fee') },
        { key: 'delivery_info', type: FieldType.Text, title: t('delivery_info') },
        { key: 'product_url', type: FieldType.Text, title: t('product_url') },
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
  const { videoUrl } = formItemParams;
  

  // 日志工具
  const debugLog = (arg: any) => {
    console.log(JSON.stringify({
      timestamp: new Date().toISOString(),
      ...arg
    }));
  };

      function parseTikTokProductUrl(productUrl: string) {
  const url = new URL(productUrl.trim());

  const match = url.pathname.match(
    /^\/([a-z]{2})\/pdp\/(?:[^/]+\/)?(\d+)\/?$/i
  );

  if (!match) {
    throw new Error('链接中未找到地区或商品ID');
  }

  return {
    product_id: match[2], // 保持字符串，避免精度丢失
    region: match[1].toUpperCase(),
  };
}


  try {
      const params = parseTikTokProductUrl(videoUrl);

    let toolId: string;
    let toolArgs: Record<string, string>;

     toolId = 'action.tikhub-web-fetch-product-detail-v3-c0538ffd335b';
     toolArgs = { product_id: params.product_id,region: params.region };

      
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
    if(data.data.status==="failed"){
        throw new Error(data.data.error.message)
      }

    const value: any = data.data.result.value;

      const component = (
        value.data.product_data.page_config.components_map ?? []
      ).find((item: any) => item.component_name === 'product_info')?.component_data;

      if (!component?.product_info) {
        throw new Error('返回结果中未找到商品详情');
      }

      const product = component.product_info;
      const shop: any = component.shop_info ?? {};

      const region = value.data.params?.region ?? shop.region ?? '';

      const toNumber = (value: any) => {
        if (value === null || value === undefined || value === '') {
          return null;
        }

        const number = Number(value);
        return Number.isFinite(number) ? number : null;
      };


    return {
      code: FieldExecuteCode.Success,
      data: {
          id: `${Math.random()}`,
          product_id: product.product_id ?? '',
          title: product.title ?? '',
          region,
          currency: product.price?.currency ?? '',
          min_price: toNumber(product.price?.min_sku_price),
          max_price: toNumber(product.price?.max_sku_price),
          min_original_price: toNumber(product.price?.min_sku_original_price),
          sold_count: toNumber(product.sold_count),
          rating: toNumber(product.review?.product_rating),
          review_count: toNumber(product.review?.review_count),
          brand: (product.specifications ?? [])
            .find((item: any) => item.name?.toLowerCase() === 'brand')
            ?.value ?? '',
          category: (
            component.category_info?.recommended_categories ?? []
          )
            .map((item: any) => item.category_name)
            .filter(Boolean)
            .join(' > '),
          description: (product.desc_blocks ?? [])
            .flatMap((block: any) => [
              typeof block.text === 'string' ? block.text : '',
              ...(Array.isArray(block.content)
                ? block.content.filter((item: any) => typeof item === 'string')
                : [])
            ])
            .filter(Boolean)
            .join('\n'),
          product_images: [
            ...new Set(
              (product.images ?? [])
                .flatMap((image: any) => image.url_list ?? [])
                .filter(Boolean)
            )
          ].join(','),
          detail_images: [
            ...new Set(
              (product.desc_blocks ?? [])
                .flatMap((block: any) => block.image?.url_list ?? [])
                .filter(Boolean)
            )
          ].join(','),
          variant_groups: (product.sale_props ?? [])
            .map((group: any) => {
              const values = (group.sale_prop_values ?? [])
                .map((item: any) => item.prop_value)
                .filter(Boolean)
                .join('、');

              return `${group.prop_name}：${values}`;
            })
            .join('\n'),
          specifications: (product.specifications ?? [])
            .map((item: any) => `${item.name}：${item.value ?? ''}`)
            .join('\n'),
          sku_details: JSON.stringify(
            (product.skus ?? []).map((sku: any) => ({
              sku_id: sku.sku_id,
              price: sku.price?.sale_price_format ?? '',
              currency: sku.price?.currency_name ?? '',
              stock: toNumber(sku.stock),
              specifications: (sku.sku_sale_props ?? [])
                .map((item: any) => `${item.prop_name}：${item.prop_value}`)
                .join('\n')
            }))
          ),
          seller_id: product.seller_id ?? shop.seller_id ?? '',
          shop_name: shop.shop_name ?? '',
          shop_url: shop.shop_link ?? '',
          shop_rating: toNumber(shop.shop_rating),
          shop_followers: toNumber(shop.followers_count),
          shipping_fee: toNumber(product.logistic?.shipping_fee?.price_val),
          delivery_info: [
            product.logistic?.delivery_name,
            product.logistic?.lead_time
          ]
            .filter(Boolean)
            .join('；'),
          product_url: region && product.product_id
            ? `https://shop.tiktok.com/${region.toLowerCase()}/pdp/${product.product_id}`
            : '',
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
