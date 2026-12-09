export const scoreEvent=event=>({home:5,product:10,pricing:20,brochure_download:15,contact_form:30}[event]||0);
export const intentBand=score=>score>=70?'High':score>=40?'Medium':'Low';
