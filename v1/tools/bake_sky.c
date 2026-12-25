#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef float f; typedef struct{f x,y,z;}V;
static inline V v(f a,f b,f c){V r={a,b,c};return r;}
static inline V ad(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static inline V mu(V a,f s){return v(a.x*s,a.y*s,a.z*s);}
static inline V mm(V a,V b){return v(a.x*b.x,a.y*b.y,a.z*b.z);} static inline f dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline V nm(V a){return mu(a,1/sqrtf(dt(a,a)+1e-12f));}
static inline V mx(V a,V b,f t){return ad(mu(a,1-t),mu(b,t));}
static inline f cl(f a){return a<0?0:a>1?1:a;} static inline f ss(f a,f b,f x){x=cl((x-a)/(b-a));return x*x*(3-2*x);}
static inline f h2(int x,int y){unsigned n=x*374761393u+y*668265263u;n=(n^(n>>13))*1274126177u;n^=n>>16;return (n&0xffffff)/16777215.f;}
static f ns(f x,f y){int i=floorf(x),j=floorf(y);f a=x-i,b=y-j;a=a*a*a*(a*(a*6-15)+10);b=b*b*b*(b*(b*6-15)+10);
 f p=h2(i,j),q=h2(i+1,j),r=h2(i,j+1),s=h2(i+1,j+1);return p+(q-p)*a+(r-p)*b+(p-q-r+s)*a*b;}
static f fbm(f x,f y,int o){f a=.5,s=0;for(;o--;){s+=a*ns(x,y);a*=.5;f t=1.6f*x+1.2f*y;y=-1.2f*x+1.6f*y+17.3f;x=t+3.1f;}return s;}
static f ridg(f x,f y,int o){f a=.5,s=0,p=1;for(;o--;){f n=1-fabsf(2*ns(x,y)-1);n*=n;s+=a*n*p;p=cl(n*1.4f);a*=.5;f t=1.6f*x+1.2f*y;y=-1.2f*x+1.6f*y+7.3f;x=t+1.1f;}return s;}
#define N 4096
#define EXT 9000.f
static f *H;
static f hgt(f x,f z){f u=(x/EXT*.5f+.5f)*(N-1),w=(z/EXT*.5f+.5f)*(N-1);if(u<0||w<0||u>=N-1||w>=N-1)return -50;int i=u,j=w;f a=u-i,b=w-j;f*p=H+j*N+i;return (p[0]*(1-a)+p[1]*a)*(1-b)+(p[N]*(1-a)+p[N+1]*a)*b;}
static void wr(const char*n,int w,int h,unsigned char*d){FILE*o=fopen(n,"wb");fprintf(o,"P6\n%d %d\n255\n",w,h);fwrite(d,3,w*h,o);fclose(o);}
static f aces(f x){return cl((x*(2.51f*x+.03f))/(x*(2.43f*x+.59f)+.14f));}
static unsigned char q(f x,f d){x=powf(cl(x),1/2.2f)*255+d;return x<0?0:x>255?255:x;}
typedef struct{V sun,sc,zen,hor,amb;f fog,exp;int night;}Sky;
static V skyc(V d,Sky*S){f y=d.y<0?0:d.y;V c=mx(S->hor,S->zen,powf(cl(y),.55f));f s=cl(dt(d,S->sun));
 if(!S->night){c=ad(c,mu(S->sc,.07f*powf(s,6)+.18f*powf(s,60)+1.2f*powf(s,900)+(s>.99985f?12:0)));}
 if(y>.004f){f k=1.f/(y+.09f),X=d.x*k,Z=d.z*k;f w=fbm(X*1.1f+5,Z*1.1f,4);f n=fbm(X*1.3f+w*1.8f,Z*2.6f+w*1.2f+9,8);
  f a=ss(.47f,.78f,n)*ss(0,.12f,y);f n2=fbm(X*1.3f+w*1.8f+S->sun.x*.12f,Z*2.6f+w*1.2f+9+S->sun.z*.2f,6);f lit=cl(.62f+(n-n2)*3.5f);
  if(S->night)a*=.35f;V cc=ad(mu(S->sc,(S->night?.03f:.17f)*lit*(1+2*powf(s,8))),mu(S->amb,.75f));c=mx(c,cc,a*.8f);
  if(S->night){f az=atan2f(d.z,d.x);f st=h2((int)(az*900),(int)(d.y*1100));if(st>.9988f)c=ad(c,mu(v(.8f,.9f,1),(st-.9988f)*900*(1-a)));
   for(int b=0;b<3;b++){f base=.13f+.07f*b+.09f*(fbm(az*1.7f+b*9+20,b*3.f,4)-.5f)*2;f t=(y-base)/.32f;if(t>0){f ray=.35f+.9f*powf(ns(az*46+b*31+fbm(az*9,b,3)*5,b),2);f e=ss(0,.05f,t)*expf(-t*4.2f)*ray*ss(.38f,.62f,fbm(az*1.1f+b*4+3,7.f+b,3));
    c=ad(c,mu(mx(v(.10f,.95f,.46f),v(.45f,.16f,.8f),cl(t*1.7f)),e*.95f));}}}}
 return c;}
static V trace(V d,Sky*S){V o=v(0,4,0);f t=700,pt=t;int hit=0;if(d.y<.32f)for(int i=0;i<700&&t<12500;i++){f y=o.y+d.y*t,h=hgt(d.x*t,d.z*t);if(y<h&&h>0){hit=1;f a=pt,b=t;for(int k=0;k<9;k++){f m=(a+b)/2;if(o.y+d.y*m<hgt(d.x*m,d.z*m))b=m;else a=m;}t=b;break;}pt=t;f g=(y-h)*.35f;t+=g<4+t*.0012f?4+t*.0012f:g;if(y>1900)break;}
 if(!hit)return skyc(d,S);
 f x=d.x*t,z=d.z*t,e=5+t*.0012f;V n=nm(v(hgt(x-e,z)-hgt(x+e,z),2*e,hgt(x,z-e)-hgt(x,z+e)));f y=hgt(x,z);
 V nb=nm(v(n.x+.35f*(fbm(x*.05f+y*.045f,z*.05f+y*.06f,4)-.47f),n.y,n.z+.35f*(fbm(x*.05f+50-y*.05f,z*.05f+y*.055f,4)-.47f)));
 f sh=1;V p=v(x,y+6,z);for(f s=12;s<2600;s*=1.09f){f c=p.y+S->sun.y*s-hgt(p.x+S->sun.x*s,p.z+S->sun.z*s);f k=c/s*14;if(k<sh)sh=k;if(sh<0){sh=0;break;}}
 f nn=fbm(x*.012f,z*.012f,5);f sn=ss(.50f,.70f,nb.y+(nn-.47f)*.55f+y*.00008f);V rock=mu(mx(v(.10f,.095f,.10f),v(.23f,.2f,.18f),fbm(x*.03f,y*.09f+z*.03f,5)),1);
 V al=mx(rock,v(.86f,.9f,.95f),sn);if(t<3200&&y>0&&y<120){f st=fbm(y*.12f+fbm(x*.01f,z*.01f,3)*4,x*.002f+z*.002f,4);V be=mx(v(.50f,.74f,.86f),v(.90f,.94f,.97f),cl(st*1.3f+.35f*nb.y));al=mx(v(.16f,.50f,.60f),be,ss(2,14,y));}
 f l=cl(dt(nb,S->sun));f ao=.55f+.45f*cl(n.y);V c=mm(al,ad(mu(S->sc,l*sh*1.0f),mu(S->amb,ao*1.1f+.25f*cl(.5f-.5f*dt(nb,S->sun)))));
 f fo=1-expf(-t*S->fog*expf(-y*.0011f));V hz=skyc(nm(v(d.x,.015f,d.z)),S);return mx(c,hz,cl(fo));}
static void pano(const char*name,Sky S,int W){int Hh=W/2;unsigned char*o=malloc(W*Hh*3);S.sun=nm(S.sun);
 #pragma omp parallel for schedule(dynamic,8)
 for(int j=0;j<Hh;j++)for(int i=0;i<W;i++){f el=(.5f-(j+.5f)/Hh)*(f)M_PI,az=((i+.5f)/W-.5f)*2*(f)M_PI;int under=el<0;f e=under?-el*1.0f:el;V d=v(cosf(e)*cosf(az),sinf(e),cosf(e)*sinf(az));V c;
  if(under){f k=e;d.y=sinf(e*.9f+.01f*(ns(az*400,e*900)-.5f));c=trace(nm(d),&S);f fr=.12f+.75f*powf(1-cl(sinf(k)),7);c=ad(mu(c,fr),mu(v(.012f,.05f,.07f),S.night?.2f:.9f));}else c=trace(d,&S);
  f dd=h2(i,j)-.5f;c=mu(c,S.exp);unsigned char*p=o+(j*W+i)*3;p[0]=q(aces(c.x),dd);p[1]=q(aces(c.y),dd);p[2]=q(aces(c.z),dd);}
 wr(name,W,Hh,o);free(o);}
static f wor(f x,f y,f*d2){int i=floorf(x),j=floorf(y);f a=9,b=9;for(int m=-1;m<2;m++)for(int n=-1;n<2;n++){f px=i+m+h2(i+m,j+n)-x,py=j+n+h2(i+m+99,j+n+37)-y;f d=sqrtf(px*px+py*py);if(d<a){b=a;a=d;}else if(d<b)b=d;}*d2=b;return a;}
static void ice(int W){unsigned char*C=malloc(W*W*3),*D=malloc(W*W*3),*M=malloc(W*W*3);f*h=malloc(W*W*4);
 #pragma omp parallel for
 for(int j=0;j<W;j++)for(int i=0;i<W;i++){f x=(i+.5f)/W*20,y=(j+.5f)/W*20;f wx=x+1.1f*(fbm(x*.7f,y*.7f,5)-.5f),wy=y+1.1f*(fbm(x*.7f+40,y*.7f,5)-.5f),e,a;
  a=wor(wx*.23f,wy*.23f,&e);f c1=expf(-(e-a)*(60+90*ns(x,y)));a=wor(wx*.6f+9,wy*.6f,&e);f c2=expf(-(e-a)*70)*ss(.4f,.62f,fbm(x*.3f,y*.3f+8,3));a=wor(x*2.3f,y*2.3f+4,&e);f c3=expf(-(e-a)*45)*ss(.52f,.7f,fbm(x*.5f+30,y*.5f,3));
  f veil=0;{a=wor(wx*.23f+.012f,wy*.23f+.02f,&e);veil=expf(-(e-a)*7)*fbm(x*3,y*3,5);}
  a=wor(x*7,y*7,&e);f sz=.05f+.13f*h2((int)floorf(x*7),(int)floorf(y*7));f bub=ss(sz,sz*.6f,a)*ss(.54f,.66f,fbm(x*.55f+70,y*.55f,3));
  f sd=fbm(x*.42f+11,y*.42f+3,3);f sn=ss(.50f,.64f,sd*.75f+fbm(x*1.6f,y*3.2f,6)*.28f);f fr=fbm(x*2.2f,y*2.2f+77,7);sn=cl(sn*(.55f+.8f*fr));
  f scr=0;for(int k=0;k<4;k++){f th=k*.83f+.4f,u=x*cosf(th)+y*sinf(th),w=-x*sinf(th)+y*cosf(th);f g=ns(u*.35f+k*40,floorf(w*34));f lw=fabsf(w*34-floorf(w*34)-.5f);if(h2((int)floorf(w*34),k*7)>.9f)scr+=ss(.6f,.85f,g)*ss(.3f,.0f,lw);}
  V deep=mx(v(.022f,.13f,.20f),v(.09f,.34f,.43f),cl(fbm(x*.35f,y*.35f+50,5)*1.7f-.35f));f wht=cl(c1*.85f+c2*.55f+c3*.28f+veil*.45f+bub*.5f+scr*.28f);
  V c=mx(deep,v(.74f,.88f,.94f),wht);c=mx(c,mu(v(.86f,.91f,.96f),.86f+.2f*fr),sn);
  int o=j*W+i;f gr=h2(i,j)-.5f;C[o*3]=q(c.x,gr);C[o*3+1]=q(c.y,gr);C[o*3+2]=q(c.z,gr);
  f ro=.10f+.13f*fbm(x*1.3f,y*1.3f,5)+wht*.3f+sn*.55f;D[o*3]=255;D[o*3+1]=255*cl(ro);D[o*3+2]=255*cl(sn+wht*.55f);
  h[o]=sn*(.035f+.05f*fbm(x*9,y*9,5))-c1*.03f-c2*.012f-scr*.004f+.012f*fbm(x*1.1f,y*1.1f,3);}
 for(int j=0;j<W;j++)for(int i=0;i<W;i++){int a=i?i-1:0,b=i<W-1?i+1:i,c=j?j-1:0,d=j<W-1?j+1:j;f s=W/20.f*.5f*.8f;V n=nm(v((h[j*W+a]-h[j*W+b])*s,(h[c*W+i]-h[d*W+i])*-s,1));unsigned char*p=M+(j*W+i)*3;p[0]=127.5f+127*n.x;p[1]=127.5f+127*n.y;p[2]=127.5f+127*n.z;}
 wr("ice_c.ppm",W,W,C);wr("ice_d.ppm",W,W,D);wr("ice_n.ppm",W,W,M);}
int main(){H=malloc(sizeof(f)*N*N);
 #pragma omp parallel for schedule(dynamic,16)
 for(int j=0;j<N;j++)for(int i=0;i<N;i++){f x=(i/(f)(N-1)*2-1)*EXT,z=(j/(f)(N-1)*2-1)*EXT,r=sqrtf(x*x+z*z);f wx=x+500*(fbm(x*.0007f,z*.0007f,4)-.5f),wz=z+500*(fbm(x*.0007f+30,z*.0007f,4)-.5f);
  f rr=ridg(wx*.00052f+3.3f,wz*.00052f+8.1f,11);f m=ss(1500,4300,r+1100*(fbm(x*.0006f+70,z*.0006f,3)-.5f)*2);f low=fbm(x*.0016f,z*.0016f+4,8);
  H[j*N+i]=m*(rr*1750*(.45f+.9f*fbm(x*.0003f+9,z*.0003f,2))+low*160)-22+(1-m)*-30;
  f b=fbm(x*.0065f+90,z*.0065f,6);if(r>800&&r<3000){f sh=ridg(x*.006f+3,z*.006f+9,6),cr=fbm(x*.03f,z*.03f,5);f ib=ss(.55f,.86f,b+.10f*(sh-.35f))*(26+105*sh*sh+14*(cr-.5f))-3;if(ib>1&&ib>H[j*N+i])H[j*N+i]=ib;}}
 Sky day={{.55f,.52f,.45f},{5.4f,5.0f,4.4f},{.10f,.27f,.66f},{.62f,.80f,1.0f},{.42f,.60f,.95f},.00006f,.62f,0};
 Sky dusk={{.80f,.17f,-.35f},{6.2f,3.1f,1.5f},{.13f,.22f,.50f},{1.0f,.62f,.45f},{.34f,.38f,.66f},.00008f,.72f,0};
 Sky night={{-.4f,.55f,.6f},{.30f,.42f,.62f},{.006f,.014f,.045f},{.03f,.075f,.13f},{.045f,.085f,.15f},.00006f,1.5f,1};
 pano("day.ppm",day,4096);pano("dusk.ppm",dusk,4096);pano("night.ppm",night,4096);return 0;}
