const shopData = [
  {
    srNo: 1,
    shopNo: "153039600081 ",
    distributor: "शेती सेवावकास वळीवडे",
    address: "हनुमान गल्ली, कसबा बावडा",
    villages: "कसबा बावडा, रुईकर कॉलनी"
  },
  {
    srNo: 2,
    shopNo: "KVD-002",
    distributor: "श्रीमती. आशा शिंदे",
    address: "मेन रोड, न्यू शाहूपुरी",
    villages: "न्यू शाहूपुरी, इंद्रप्रस्थ नगर"
  },
  {
    srNo: 3,
    shopNo: "KVD-003",
    distributor: "श्री. महेश देशमुख",
    address: "शिवाजी पेठ, कोल्हापूर",
    villages: "शिवाजी पेठ, भवानी मंडप"
  },
  {
    srNo: 4,
    shopNo: "KVD-004",
    distributor: "श्री. अमोल जगताप",
    address: "जुना राजवाडा, शाहूपुरी",
    villages: "शाहूपुरी, गांधी मैदान"
  },
  {
    srNo: 5,
    shopNo: "KVD-005",
    distributor: "श्रीमती. ममता चव्हाण",
    address: "सुभाष नगर, करवीर",
    villages: "सुभाष नगर, वाठार"
  }
];

const tbody = document.querySelector('#shopsTable tbody');

shopData.forEach(shop => {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${shop.srNo}</td>
    <td>${shop.shopNo}</td>
    <td>${shop.distributor}</td>
    <td>${shop.address}</td>
    
  `;
  tbody.appendChild(row);
});
