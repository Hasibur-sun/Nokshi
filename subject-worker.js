importScripts('tf.min.js', 'subject-model.js', 'subject.js');
onmessage = async ({ data }) => { try { const r = await segment(data, step => postMessage({ step })), b = r.mask.transferToImageBitmap(); postMessage({ mask: b, area: r.area }, [b]); } catch (e) { postMessage({ error: String(e && e.message || e) }); } };
