#ifdef GL_ES
precision mediump float;
#endif

#define PI 3.14159265359

uniform vec2 u_resolution;
uniform float u_time;

float plot(vec2 st, float pct){
    return smoothstep(pct-.01,pct,st.y) - 
           smoothstep(pct,pct+.01,st.y);
}

float circular(float v){
    return (smoothstep(0., .5, v) -
            smoothstep(.5, 1., v));
}


vec3 sky_blue_color = vec3(0.2118, 0.302, 0.8314);
vec3 sea_blue_color = vec3(0.0902, 0.1451, 0.4392);
vec3 sunset_orange_color = vec3(0.9412, 0.4549, 0.0);

void main() {
    vec2 st = gl_FragCoord.xy/u_resolution;

    vec3 color = sky_blue_color;

    float background_function = step(st.y,0.3);
    vec3 draw_sky_sea_background = background_function * sea_blue_color + (1. - background_function) * sky_blue_color;

    color = draw_sky_sea_background;

    vec2 sunset_sky = vec2(1.2*(st.x-0.8),st.y-0.4);
    vec2 sunset_sea = vec2(1.2*(st.x-0.8),st.y+0.75);

    float sunset_sky_function = step(sunset_sky.x*sunset_sky.x,sunset_sky.y)*(1.-smoothstep(sunset_sky.x*sunset_sky.x,sunset_sky.x*sunset_sky.x+0.8,sunset_sky.y)); 
    float sunset_sea_function = smoothstep(sunset_sea.x*sunset_sea.x,sunset_sea.x*sunset_sea.x+0.2,1.-sunset_sea.y); 

    float sunset_function = sunset_sea_function + sunset_sky_function;
    vec3 draw_sunset = (1. - sunset_function) * color + sunset_function * sunset_orange_color;

    color = draw_sunset;

    

    

    gl_FragColor = vec4(color,1.);

}
