// Simple UI helper for toasts and modals
window.UI = (function(){
    // Create DOM containers
    function createContainers(){
        if(document.getElementById('ui-toast-container')) return;
        const toastContainer = document.createElement('div');
        toastContainer.id = 'ui-toast-container';
        toastContainer.style.position = 'fixed';
        toastContainer.style.zIndex = '99999';
        toastContainer.style.right = '12px';
        toastContainer.style.bottom = '20px';
        toastContainer.style.display = 'flex';
        toastContainer.style.flexDirection = 'column';
        toastContainer.style.gap = '8px';
        document.body.appendChild(toastContainer);

        const modalWrapper = document.createElement('div');
        modalWrapper.id = 'ui-modal-wrapper';
        modalWrapper.style.position = 'fixed';
        modalWrapper.style.inset = '0';
        modalWrapper.style.display = 'none';
        modalWrapper.style.alignItems = 'center';
        modalWrapper.style.justifyContent = 'center';
        modalWrapper.style.zIndex = '100000';
        document.body.appendChild(modalWrapper);

        const modalBg = document.createElement('div');
        modalBg.id = 'ui-modal-bg';
        modalBg.style.position = 'absolute';
        modalBg.style.inset = '0';
        modalBg.style.background = 'rgba(0,0,0,0.45)';
        modalBg.style.backdropFilter = 'blur(2px)';
        modalWrapper.appendChild(modalBg);

        const modalCard = document.createElement('div');
        modalCard.id = 'ui-modal-card';
        modalCard.style.position = 'relative';
        modalCard.style.minWidth = '280px';
        modalCard.style.maxWidth = '720px';
        modalCard.style.margin = '16px';
        modalCard.style.background = '#fff';
        modalCard.style.borderRadius = '14px';
        modalCard.style.boxShadow = '0 12px 40px rgba(0,0,0,0.12)';
        modalCard.style.padding = '18px';
        modalCard.style.zIndex = '100001';
        modalWrapper.appendChild(modalCard);

        const modalTitle = document.createElement('div');
        modalTitle.id = 'ui-modal-title';
        modalTitle.style.fontSize = '18px';
        modalTitle.style.fontWeight = '700';
        modalTitle.style.marginBottom = '8px';
        modalCard.appendChild(modalTitle);

        const modalBody = document.createElement('div');
        modalBody.id = 'ui-modal-body';
        modalBody.style.fontSize = '14px';
        modalBody.style.color = '#333';
        modalBody.style.marginBottom = '14px';
        modalCard.appendChild(modalBody);

        const modalActions = document.createElement('div');
        modalActions.id = 'ui-modal-actions';
        modalActions.style.display = 'flex';
        modalActions.style.gap = '8px';
        modalActions.style.justifyContent = 'flex-end';
        modalCard.appendChild(modalActions);
    }

    function toast(message, opts){
        createContainers();
        const container = document.getElementById('ui-toast-container');
        const t = document.createElement('div');
        t.className = 'ui-toast';
        t.style.background = '#111';
        t.style.color = '#fff';
        t.style.padding = '12px 14px';
        t.style.borderRadius = '10px';
        t.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
        t.style.maxWidth = '320px';
        t.style.fontSize = '14px';
        t.textContent = message;
        container.appendChild(t);
        const duration = (opts && opts.duration) || 3500;
        setTimeout(()=>{ t.style.transition = 'opacity 250ms, transform 250ms'; t.style.opacity='0'; t.style.transform='translateY(8px)'; setTimeout(()=>t.remove(),260); }, duration);
        return t;
    }

    function modal(title, message, buttons){
        // buttons: [{label:'OK',class:'primary',onClick:fn}, ...]
        createContainers();
        const wrapper = document.getElementById('ui-modal-wrapper');
        const titleEl = document.getElementById('ui-modal-title');
        const bodyEl = document.getElementById('ui-modal-body');
        const actions = document.getElementById('ui-modal-actions');
        titleEl.textContent = title || '';
        if(typeof message === 'string') bodyEl.textContent = message; else { bodyEl.innerHTML = ''; bodyEl.appendChild(message); }
        actions.innerHTML = '';
        buttons = buttons || [{label:'OK', className:'ui-btn-primary', onClick:function(){ closeModal(); }}];
        buttons.forEach(btn=>{
            const b = document.createElement('button');
            b.textContent = btn.label || 'OK';
            b.className = btn.className || 'ui-btn';
            b.style.padding = '10px 14px';
            b.style.borderRadius = '10px';
            b.style.border = 'none';
            b.style.cursor = 'pointer';
            if(btn.className && btn.className.includes('primary')){
                b.style.background = '#111'; b.style.color = '#fff';
            } else { b.style.background = '#f3f3f3'; b.style.color = '#111'; }
            b.addEventListener('click', function(e){
                try{ if(typeof btn.onClick === 'function') btn.onClick(e); } catch(err){}
                if(!btn.noClose) closeModal();
            });
            actions.appendChild(b);
        });
        wrapper.style.display = 'flex';
        // Focus first button
        setTimeout(()=>{ const firstBtn = actions.querySelector('button'); if(firstBtn) firstBtn.focus(); },20);
        return {close: closeModal};
    }

    function closeModal(){
        const wrapper = document.getElementById('ui-modal-wrapper');
        if(wrapper) wrapper.style.display = 'none';
    }

    function confirm(message, cb){
        const m = modal('Confirm', message, [
            {label:'Cancel', className:'ui-btn', onClick:function(){ if(cb) cb(false); }},
            {label:'Yes', className:'ui-btn-primary', onClick:function(){ if(cb) cb(true); }}
        ]);
    }

    // Expose API
    return {
        toast: toast,
        modal: modal,
        confirm: confirm,
        closeModal: closeModal
    };
})();
