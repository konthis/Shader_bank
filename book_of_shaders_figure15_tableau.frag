#ifdef GL_ES
precision mediump float;
#endif

#define TWO_PI 6.28318530718
uniform vec2 u_resolution;

vec3 border_square(vec3 border_color,vec3 square_color,vec4 border_gap, vec2 st){
    float top   = 1. - floor(border_gap.s + st.y);
    float bot   = 1. - floor(border_gap.p - st.y);
    float left  = 1. - floor(border_gap.q - st.x);
    float right = 1. - floor(border_gap.t + st.x);
    vec3 color = vec3(top*right*left*bot);
    color = color*square_color + (1.-color)*border_color;
    return color;
}

vec3 rectangle(in vec2 reference_point,in vec2 st, in vec4 offsets){
    float top       = 1. - step(reference_point.y + offsets.s, st.y);
    float right     = 1. - step(reference_point.x + offsets.t, st.x);
    float bottom    = step(reference_point.y - offsets.p, st.y); 
    float left      = step(reference_point.x - offsets.q, st.x);
    return vec3(top*right*bottom*left);

}

vec3 PURPLE = vec3(0.3294, 0.0078, 0.4275);
vec3 GREEN  = vec3(0.,1.,0.);
vec3 RED    = vec3(1.,0.,0.);
vec3 YELLOW = vec3(1.,1.,0.);
vec3 BLUE   = vec3(0.,0.,1.);
void main(){
    vec2 st = gl_FragCoord.xy/u_resolution.xy;
    vec3 color = vec3(0.);
    // color = PURPLE*rectangle(vec2(0.4,0.5),st,vec4(0.2));
    // rect 1
    color = RED*rectangle(vec2(0.05,.9), st, vec4(0.1,0.05,0.1,0.05));
    // rect 2
    color += RED*rectangle(vec2(0.2,.9), st, vec4(0.1,0.05,0.1,0.05));
    // rect 3
    color += vec3(1.)*rectangle(vec2(0.5,.9), st, vec4(0.1,0.2,0.1,0.2));
    // rect 4
    color += vec3(1.)*rectangle(vec2(0.8,.9), st, vec4(0.1,0.1,0.1,0.05));
    // rect 5
    color += YELLOW*rectangle(vec2(0.95,.9), st, vec4(0.1,0.1,0.1,0.005));
    // rect 6
    color += RED*rectangle(vec2(0.05,.7), st, vec4(0.05,0.05,0.15,0.05));
    // rect 7
    color += RED*rectangle(vec2(0.2,.7), st, vec4(0.05,0.05,0.15,0.05));
    // rect 8
    color += vec3(1.)*rectangle(vec2(0.5,.65), st, vec4(0.1,0.2,0.1,0.2));
    // rect 9
    color += vec3(1.)*rectangle(vec2(0.8,.65), st, vec4(0.1,0.1,0.1,0.05));
    // rect 10
    color += YELLOW*rectangle(vec2(0.95,.65), st, vec4(0.1,0.1,0.1,0.005));
    // rect 11
    color += vec3(1.)*rectangle(vec2(0.125,.3), st, vec4(0.2,0.125,0.3,0.15));
    // rect 12
    color += vec3(1.)*rectangle(vec2(0.5,.3), st, vec4(0.2,0.2,0.15,0.2));
    // rect 13
    color += vec3(1.)*rectangle(vec2(0.8,.3), st, vec4(0.2,0.1,0.15,0.05));
    // rect 14
    color += YELLOW*rectangle(vec2(0.95,.35), st, vec4(0.15,0.1,0.2,0.005));
    // rect 15
    color += vec3(1.)*rectangle(vec2(0.45,.05), st, vec4(0.05,0.25,0.2,0.15));
    // rect 16
    color += BLUE*rectangle(vec2(0.825,.05), st, vec4(0.05,0.075,0.05,0.075));
    // rect 17
    color += BLUE*rectangle(vec2(0.975,.05), st, vec4(0.05,0.05,0.05,0.03));

    gl_FragColor = vec4(color,1.0);
}