const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry,i)=>{
        if(entry.isIntersecting){
            setTimeout(()=>{
                entry.target.classList.add('visible');
            },i*80);
        }
    });
},{threshold:0.08});

reveals.forEach(e1=>observer.observe(e1));

document.querySelectorAll('button').forEach(btn=>{
    btn.addEventListener('click',function(){
        this.style.transform = 'scale(0.97)';
        setTimeout(()=>this.style.transform = '',120);
    });
});