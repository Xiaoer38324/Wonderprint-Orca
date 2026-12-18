#ifndef SLIC3R_FILAMENT_MIXER_H
#define SLIC3R_FILAMENT_MIXER_H

#include <cstddef>
#include <vector>

namespace Slic3r {

struct FilamentMixerComponent {
    unsigned char r = 0;
    unsigned char g = 0;
    unsigned char b = 0;
    double        weight = 0.0;
};

void filament_mixer_lerp(unsigned char r1, unsigned char g1, unsigned char b1,
                         unsigned char r2, unsigned char g2, unsigned char b2,
                         float t,
                         unsigned char* out_r, unsigned char* out_g, unsigned char* out_b);

void filament_mixer_lerp_float(float r1, float g1, float b1,
                               float r2, float g2, float b2,
                               float t,
                               float* out_r, float* out_g, float* out_b);

void filament_mixer_lerp_linear_float(float r1, float g1, float b1,
                                      float r2, float g2, float b2,
                                      float t,
                                      float* out_r, float* out_g, float* out_b);

// Native multi-color mixing via prusa-fdm-mixer.
// Ignores entries with non-finite or <= 0 weights.
// Returns false (and sets outputs to 0,0,0) if no valid component remains.
// Returns the exact input RGB if only 1 valid component remains.
bool filament_mixer_mix_multi(const FilamentMixerComponent* components,
                              std::size_t count,
                              unsigned char* out_r,
                              unsigned char* out_g,
                              unsigned char* out_b);

inline bool filament_mixer_mix_multi(const std::vector<FilamentMixerComponent>& components,
                                     unsigned char* out_r,
                                     unsigned char* out_g,
                                     unsigned char* out_b)
{
    return filament_mixer_mix_multi(components.data(), components.size(), out_r, out_g, out_b);
}

} // namespace Slic3r

#endif
